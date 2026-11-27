@echo off
title Smart Health Bot - START ALL SERVERS
cd /d "%~dp0"
cls
echo ============================================================
echo         STARTING SMART HEALTH BOT (Full-Stack)
echo ============================================================
echo.

echo 1. Stopping any existing instances on ports 8000 / 5173...
powershell -NoProfile -Command "Get-Process | Where-Object { $_.Name -match 'uvicorn|node' } | Stop-Process -Force -ErrorAction SilentlyContinue"

echo 2. Launching Backend (FastAPI on port 8000)...
start "HealthBot - Backend" /min cmd /c "cd /d %~dp0backend && .venv\Scripts\activate.bat && uvicorn main:app --host 0.0.0.0 --port 8000"

echo 3. Launching Frontend (Vite on port 5173)...
start "HealthBot - Frontend" /min cmd /c "cd /d %~dp0frontend && .\node_modules\.bin\vite.cmd --host 0.0.0.0 --port 5173"

echo 4. Generating Mobile QR code...
%~dp0backend\.venv\Scripts\python.exe "%~dp0generate_qr_page.py" >nul 2>&1

echo 5. Waiting for servers to initialize...
timeout /t 3 /nobreak >nul

echo 6. Opening in Browser and displaying QR code...
start http://localhost:5173
start "" "%~dp0mobile_qr.html"

cls
echo ============================================================
echo           SMART HEALTH BOT IS LIVE AND RUNNING!
echo ============================================================
echo.
echo Local PC URL:  http://localhost:5173
echo Mobile QR:     Opened in your browser window to scan
echo.
echo [INFO] Servers are running in the background.
echo [INFO] To stop the bot anytime, double-click STOP_SERVERS.bat
echo.
pause
