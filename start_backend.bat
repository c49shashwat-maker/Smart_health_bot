@echo off
title Smart Health Bot - BACKEND (port 8000)
cd /d "%~dp0backend"
echo.
echo ============================================
echo   Smart Health Bot - FastAPI Backend
echo   Running at: http://localhost:8000
echo   API Docs:   http://localhost:8000/docs
echo ============================================
echo.
call .venv\Scripts\activate.bat
uvicorn main:app --reload --port 8000
pause
