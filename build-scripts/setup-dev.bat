@echo off
echo ========================================
echo Setting up Development Environment
echo ========================================
echo.

echo [1/3] Installing Node dependencies...
call npm install
if errorlevel 1 goto error

echo.
echo [2/3] Setting up Python backend...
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
echo [3/3] Verifying installation...
echo Node.js version:
call node --version
echo Python version:
call python --version

echo.
echo ========================================
echo Development environment ready!
echo ========================================
echo.
echo To start the application:
echo   npm run dev
echo.
goto end

:error
echo.
echo ========================================
echo Setup failed!
echo ========================================
echo.
exit /b 1

:end
