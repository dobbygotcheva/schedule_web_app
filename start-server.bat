@echo off
REM Yoga for Programmers - Quick Start Server for Windows
REM Simple script to start a local development server

echo.
echo ========================================
echo   Yoga for Programmers - Local Server
echo ========================================
echo.

REM Check if Python is available
where python >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo [OK] Python found
    echo Starting server on http://localhost:8000
    echo.
    echo Open your browser and navigate to:
    echo    http://localhost:8000/classes.html
    echo.
    echo Press Ctrl+C to stop the server
    echo ========================================
    echo.
    python -m http.server 8000
) else (
    echo [ERROR] Python not found!
    echo.
    echo Please install Python from https://www.python.org
    echo Or use another method:
    echo   - Node.js: npx http-server
    echo   - PHP: php -S localhost:8000
    echo.
    pause
    exit /b 1
)

