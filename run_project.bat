@echo off
title SmartAgro Pro Launcher
echo Starting SmartAgro Pro Full-Stack System...

:: 1. Start the Backend in a new window
start "SmartAgro Backend" cmd /k "cd /d C:\Users\varsh\Downloads\SmartAgro_System\backend && venv\Scripts\activate && python main.py"

:: 2. Start the Frontend in a new window
start "SmartAgro Frontend" cmd /k "cd /d C:\Users\varsh\Downloads\SmartAgro_System\frontend && npm run dev"

echo.
echo Both servers are launching. 
echo Backend will be at http://127.0.0.1:8000
echo Frontend will be at http://localhost:5173
echo.
pause