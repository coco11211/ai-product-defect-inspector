@echo off
echo ========================================
echo Building AI Product Defect Inspector
echo ========================================
echo.

echo [1/4] Installing Node dependencies...
call npm install
if errorlevel 1 goto error

echo.
echo [2/4] Building React application...
call npm run build
if errorlevel 1 goto error

echo.
echo [3/4] Installing Python dependencies...
cd python-backend
if not exist venv (
    echo Creating Python virtual environment...
    python -m venv venv
)
call venv\Scripts\activate
pip install -r requirements.txt
if errorlevel 1 goto error
cd ..

echo.
echo [4/4] Building Windows installer...
call npm run build:electron
if errorlevel 1 goto error

echo.
echo ========================================
echo Build completed successfully!
echo ========================================
echo Installer location: dist\AI-Product-Defect-Inspector-Setup.exe
echo.
goto end

:error
echo.
echo ========================================
echo Build failed!
echo ========================================
echo.
exit /b 1

:end
