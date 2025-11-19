const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electron', {
  // File dialogs
  selectImages: () => ipcRenderer.invoke('select-images'),
  selectDirectory: () => ipcRenderer.invoke('select-directory'),
  saveReport: (defaultPath) => ipcRenderer.invoke('save-report', defaultPath),

  // App info
  getPythonPort: () => ipcRenderer.invoke('get-python-port'),
  getAppVersion: () => ipcRenderer.invoke('get-app-version'),

  // Updates
  onUpdateAvailable: (callback) => ipcRenderer.on('update-available', callback),
  onUpdateDownloaded: (callback) => ipcRenderer.on('update-downloaded', callback),
  installUpdate: () => ipcRenderer.invoke('install-update')
});
