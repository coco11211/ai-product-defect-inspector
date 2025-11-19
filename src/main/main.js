const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const { spawn } = require('child_process');
const log = require('electron-log');
const { autoUpdater } = require('electron-updater');

// Configure logging
log.transports.file.level = 'info';
autoUpdater.logger = log;

let mainWindow;
let pythonProcess;

// Python backend configuration
const PYTHON_PORT = 8000;
const isDev = !app.isPackaged;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1024,
    minHeight: 768,
    backgroundColor: '#f5f5f5',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    },
    icon: path.join(__dirname, '../../assets/icon.png'),
    show: false,
    frame: true,
    titleBarStyle: 'default'
  });

  // Load the app
  const startUrl = isDev
    ? 'http://localhost:3000'
    : `file://${path.join(__dirname, '../../build/index.html')}`;

  mainWindow.loadURL(startUrl);

  // Show window when ready
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  // Open DevTools in development
  if (isDev) {
    mainWindow.webContents.openDevTools();
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

function startPythonBackend() {
  return new Promise((resolve, reject) => {
    const pythonPath = isDev
      ? path.join(__dirname, '../../python-backend')
      : path.join(process.resourcesPath, 'python-backend');

    const scriptPath = path.join(pythonPath, 'main.py');

    log.info(`Starting Python backend from: ${scriptPath}`);

    // Determine Python executable
    const pythonExecutable = process.platform === 'win32' ? 'python' : 'python3';

    pythonProcess = spawn(pythonExecutable, [scriptPath], {
      cwd: pythonPath,
      env: { ...process.env, PYTHONUNBUFFERED: '1' }
    });

    pythonProcess.stdout.on('data', (data) => {
      log.info(`Python: ${data.toString().trim()}`);
      if (data.toString().includes('Uvicorn running')) {
        log.info('Python backend started successfully');
        resolve();
      }
    });

    pythonProcess.stderr.on('data', (data) => {
      const message = data.toString().trim();
      log.error(`Python Error: ${message}`);

      // Don't reject on warnings
      if (!message.toLowerCase().includes('warning')) {
        // Give it a moment to see if it actually starts
        setTimeout(() => {
          if (!pythonProcess.killed) {
            resolve(); // Assume it started despite errors
          }
        }, 2000);
      }
    });

    pythonProcess.on('error', (error) => {
      log.error(`Failed to start Python: ${error.message}`);
      reject(error);
    });

    pythonProcess.on('close', (code) => {
      log.info(`Python process exited with code ${code}`);
      pythonProcess = null;
    });

    // Fallback: resolve after timeout
    setTimeout(() => {
      if (pythonProcess && !pythonProcess.killed) {
        log.info('Python backend assumed started (timeout)');
        resolve();
      }
    }, 5000);
  });
}

function stopPythonBackend() {
  if (pythonProcess) {
    log.info('Stopping Python backend');
    pythonProcess.kill();
    pythonProcess = null;
  }
}

// IPC Handlers
ipcMain.handle('select-images', async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ['openFile', 'multiSelections'],
    filters: [
      { name: 'Images', extensions: ['jpg', 'jpeg', 'png', 'bmp', 'gif'] }
    ]
  });

  return result.filePaths;
});

ipcMain.handle('select-directory', async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ['openDirectory']
  });

  return result.filePaths[0];
});

ipcMain.handle('save-report', async (event, defaultPath) => {
  const result = await dialog.showSaveDialog(mainWindow, {
    defaultPath: defaultPath,
    filters: [
      { name: 'PDF Files', extensions: ['pdf'] },
      { name: 'CSV Files', extensions: ['csv'] },
      { name: 'All Files', extensions: ['*'] }
    ]
  });

  return result.filePath;
});

ipcMain.handle('get-python-port', () => {
  return PYTHON_PORT;
});

ipcMain.handle('get-app-version', () => {
  return app.getVersion();
});

// Auto-updater events
autoUpdater.on('update-available', () => {
  log.info('Update available');
  mainWindow.webContents.send('update-available');
});

autoUpdater.on('update-downloaded', () => {
  log.info('Update downloaded');
  mainWindow.webContents.send('update-downloaded');
});

ipcMain.handle('install-update', () => {
  autoUpdater.quitAndInstall();
});

// App lifecycle
app.whenReady().then(async () => {
  try {
    log.info('App starting...');
    await startPythonBackend();
    createWindow();

    // Check for updates in production
    if (!isDev) {
      setTimeout(() => {
        autoUpdater.checkForUpdatesAndNotify();
      }, 3000);
    }
  } catch (error) {
    log.error('Failed to start app:', error);
    dialog.showErrorBox('Startup Error',
      'Failed to start the application. Please check the logs and try again.');
    app.quit();
  }

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  stopPythonBackend();
  app.quit();
});

app.on('before-quit', () => {
  stopPythonBackend();
});

app.on('will-quit', () => {
  stopPythonBackend();
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  log.error('Uncaught exception:', error);
});
