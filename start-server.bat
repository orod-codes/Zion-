@echo off
echo Starting FMS Backend Server...
echo.

REM Try to find Node.js in common locations
set NODE_PATH=""
if exist "C:\Program Files\nodejs\node.exe" set NODE_PATH="C:\Program Files\nodejs\node.exe"
if exist "C:\Program Files (x86)\nodejs\node.exe" set NODE_PATH="C:\Program Files (x86)\nodejs\node.exe"
if exist "%APPDATA%\npm\node.exe" set NODE_PATH="%APPDATA%\npm\node.exe"

if %NODE_PATH%=="" (
    echo ERROR: Node.js not found in common locations.
    echo Please install Node.js from https://nodejs.org/
    echo Or add Node.js to your system PATH.
    pause
    exit /b 1
)

echo Using Node.js at: %NODE_PATH%
echo.

REM Set environment variables
set NODE_ENV=development
set DB_DIALECT=sqlite
set DB_NAME=fms_database
set JWT_SECRET=your_super_secret_jwt_key_here_change_in_production

echo Starting server...
%NODE_PATH% src/app.js

pause
