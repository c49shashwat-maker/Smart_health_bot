@echo off
title Smart Health Bot - START ALL SERVERS + PUBLIC CLOUD LINK
cd /d "%~dp0"
cls
echo ============================================================
echo   STARTING SMART HEALTH BOT (LOCAL + PUBLIC INTERNET LINK)
echo ============================================================
echo.

echo 1. Stopping any old server processes...
powershell -NoProfile -Command "Get-Process | Where-Object { $_.Name -match 'uvicorn|node' } | Stop-Process -Force -ErrorAction SilentlyContinue"

echo 2. Starting Backend API on port 8000...
start "HealthBot - Backend" /min cmd /c "cd /d %~dp0backend && .venv\Scripts\activate.bat && uvicorn main:app --host 0.0.0.0 --port 8000"

echo 3. Starting Frontend UI on port 5173...
start "HealthBot - Frontend" /min cmd /c "cd /d %~dp0frontend && .\node_modules\.bin\vite.cmd --host 0.0.0.0 --port 5173"

echo 4. Waiting for servers to initialize...
timeout /t 3 /nobreak >nul

echo 5. Generating Live Internet Public Link...
echo.
echo ============================================================
echo       PUBLIC CLOUD LINK IS GENERATING (Localtunnel)
echo ============================================================
echo.
echo Your local URL:  http://localhost:5173
echo.
echo Note: When opening the public link for the first time, 
echo click "Click to Submit" to view the bot.
echo.
start http://localhost:5173
"C:\Program Files\nodejs\npm.cmd" exec -- localtunnel --port 5173
pause
