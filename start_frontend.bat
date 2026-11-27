@echo off
title Smart Health Bot - FRONTEND (port 5173)
cd /d "%~dp0frontend"
echo.
echo ============================================
echo   Smart Health Bot - React Frontend
echo   Running at: http://localhost:5173
echo ============================================
echo.
npx vite
pause
