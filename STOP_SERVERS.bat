@echo off
title Smart Health Bot - STOP SERVERS
cd /d "%~dp0"
cls
echo ============================================================
echo         STOPPING SMART HEALTH BOT SERVERS
echo ============================================================
echo.
echo Terminating processes on port 8000 and 5173...

powershell -NoProfile -Command "Get-Process | Where-Object { $_.Name -match 'uvicorn|node' } | Stop-Process -Force -ErrorAction SilentlyContinue; Write-Host 'Stopped backend and frontend processes.'"

echo.
echo ============================================================
echo   SUCCESS: All Smart Health Bot servers have been stopped.
echo ============================================================
echo.
pause
