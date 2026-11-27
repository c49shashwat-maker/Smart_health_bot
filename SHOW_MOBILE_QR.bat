@echo off
title Smart Health Bot - MOBILE QR CODE
cd /d "%~dp0"
cls
%~dp0backend\.venv\Scripts\python.exe "%~dp0generate_qr_page.py" >nul 2>&1
start "" "%~dp0mobile_qr.html"
echo.
echo Mobile QR Code opened in browser! Scan with your phone camera.
echo.
pause
