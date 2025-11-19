# Build Instructions

Complete instructions for building AI Product Defect Inspector for Windows 11.

## Prerequisites

### Required Software

1. **Node.js 18.x or higher**
   - Download from: https://nodejs.org/
   - Verify: `node --version`

2. **Python 3.9 or higher**
   - Download from: https://www.python.org/
   - Verify: `python --version`
   - ⚠️ Check "Add Python to PATH" during installation

3. **Git**
   - Download from: https://git-scm.com/
   - Verify: `git --version`

4. **Visual Studio Build Tools** (for native modules)
   - Download: https://visualstudio.microsoft.com/downloads/
   - Install "Desktop development with C++" workload
   - Or install via npm: `npm install --global windows-build-tools`

### Optional (Recommended)

- **Windows Terminal**: Better terminal experience
- **VSCode**: Recommended code editor

## Build Process

### Option 1: Automated Build (Recommended)

```batch
# Clone the repository
git clone <repository-url>
cd ai-product-defect-inspector

# Run automated build
cd build-scripts
build-windows.bat
```

The installer will be created in `dist/AI-Product-Defect-Inspector-Setup.exe`

### Option 2: Manual Build

#### Step 1: Clone Repository

```bash
git clone <repository-url>
cd ai-product-defect-inspector
```

#### Step 2: Install Node Dependencies

```bash
npm install
```

This will install:
- Electron
- React and dependencies
- Build tools
- Development dependencies

**Estimated time**: 2-5 minutes

#### Step 3: Setup Python Backend

```bash
cd python-backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
venv\Scripts\activate

# Install Python dependencies
pip install -r requirements.txt

# Return to root directory
cd ..
```

**Estimated time**: 3-7 minutes

#### Step 4: Build React Application

```bash
npm run build
```

This compiles the React application into static files in the `build/` directory.

**Estimated time**: 1-3 minutes

#### Step 5: Build Electron Application

```bash
npm run build:electron
```

This packages the Electron app and creates the Windows installer.

**Estimated time**: 2-5 minutes

**Output**: `dist/AI-Product-Defect-Inspector-Setup.exe`

## Build Artifacts

After a successful build, you'll find:

```
dist/
├── win-unpacked/                    # Unpacked application files
│   ├── AI Product Defect Inspector.exe
│   ├── resources/
│   │   └── app.asar                # Packaged application
│   └── ...
└── AI-Product-Defect-Inspector-Setup-1.0.0.exe  # Installer
```

## Build Configurations

### Development Build

For testing with debug symbols and development tools:

```bash
npm run pack
```

Creates unpackaged app in `dist/win-unpacked/`

### Production Build

Full optimized build with installer:

```bash
npm run build:production
```

Includes:
- React optimization
- Code minification
- Tree shaking
- Electron packaging

## Build Options

### Custom Build Configuration

Edit `package.json` to customize build:

```json
{
  "build": {
    "appId": "com.yourcompany.defectinspector",
    "productName": "AI Product Defect Inspector",
    "win": {
      "target": ["nsis"],
      "icon": "assets/icon.ico"
    }
  }
}
```

### Installer Options

NSIS installer can be customized:

```json
{
  "nsis": {
    "oneClick": false,
    "allowToChangeInstallationDirectory": true,
    "installerIcon": "assets/icon.ico",
    "uninstallerIcon": "assets/icon.ico",
    "license": "LICENSE"
  }
}
```

## Platform-Specific Notes

### Windows 11

**Required:**
- Windows 11 SDK (included in VS Build Tools)
- .NET Framework 4.5 or higher

**Optional:**
- Code signing certificate for production releases

### Windows 10

The app should work on Windows 10, but is optimized for Windows 11 UI.

## Troubleshooting

### "npm install" Fails

**Error**: node-gyp build failures

**Solution**:
```bash
npm install --global windows-build-tools
npm install
```

### Python Dependencies Fail

**Error**: "error: Microsoft Visual C++ 14.0 is required"

**Solution**:
1. Install Visual Studio Build Tools
2. Or install pre-built wheels:
   ```bash
   pip install --upgrade pip
   pip install wheel
   pip install -r requirements.txt
   ```

### Build Runs Out of Memory

**Error**: "JavaScript heap out of memory"

**Solution**:
```bash
set NODE_OPTIONS=--max_old_space_size=4096
npm run build
```

### Electron Builder Fails

**Error**: "Application entry file not found"

**Solution**:
```bash
# Ensure React build exists
npm run build

# Then build Electron
npm run build:electron
```

### Python venv Not Activating

**Error**: "cannot be loaded because running scripts is disabled"

**Solution** (PowerShell):
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
venv\Scripts\activate
```

## Build Verification

### Test the Build

1. **Install the Application**
   ```bash
   dist/AI-Product-Defect-Inspector-Setup-1.0.0.exe
   ```

2. **Launch and Verify**
   - Check application starts
   - Verify AI backend initializes
   - Test image upload
   - Run sample analysis
   - Check all features work

3. **Check Logs**
   - Location: `%APPDATA%/ai-product-defect-inspector/logs/`
   - Verify no errors

### Automated Checks

Create `test-build.bat`:

```batch
@echo off
echo Testing build...

echo Checking files exist...
if not exist "dist\win-unpacked\AI Product Defect Inspector.exe" (
    echo ERROR: Executable not found
    exit /b 1
)

if not exist "dist\AI-Product-Defect-Inspector-Setup-1.0.0.exe" (
    echo ERROR: Installer not found
    exit /b 1
)

echo Build verification passed!
```

## Optimizations

### Reduce Build Size

1. **Remove Development Dependencies**
   ```json
   "devDependencies": {
     // Move unused deps to devDependencies
   }
   ```

2. **Optimize Images**
   - Compress assets
   - Use appropriate formats

3. **Tree Shaking**
   - Already enabled in React build
   - Remove unused code

### Faster Builds

1. **Use npm ci instead of npm install**
   ```bash
   npm ci  # Faster, cleaner install
   ```

2. **Cache Dependencies**
   - Node modules cached by npm
   - Python packages cached by pip

3. **Parallel Builds**
   - Already used by Webpack and Electron Builder

## CI/CD Integration

### GitHub Actions Example

```yaml
name: Build

on:
  push:
    branches: [ main ]

jobs:
  build:
    runs-on: windows-latest

    steps:
    - uses: actions/checkout@v2

    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'

    - name: Setup Python
      uses: actions/setup-python@v2
      with:
        python-version: '3.9'

    - name: Install dependencies
      run: |
        npm install
        cd python-backend
        pip install -r requirements.txt

    - name: Build
      run: npm run build:production

    - name: Upload artifacts
      uses: actions/upload-artifact@v2
      with:
        name: installer
        path: dist/*.exe
```

## Release Process

1. **Update Version**
   ```json
   // package.json
   {
     "version": "1.0.0"
   }
   ```

2. **Update Changelog**
   - Document changes in CHANGELOG.md

3. **Build Release**
   ```bash
   npm run build:production
   ```

4. **Test Thoroughly**
   - Fresh install
   - All features
   - Different scenarios

5. **Create Release**
   - Tag version: `git tag v1.0.0`
   - Push tag: `git push --tags`
   - Upload installer to releases

## Support

For build issues:
1. Check this documentation
2. Review troubleshooting section
3. Check GitHub Issues
4. Create new issue with build logs

---

**Last Updated**: November 2024
