@echo off
echo Starting HostelHub...
echo.

echo [1/2] Starting Backend (port 5000)...
start "HostelHub Backend" cmd /k "cd /d %~dp0hostel-backend && npm run dev"

timeout /t 2 /nobreak >nul

echo [2/2] Starting Frontend (port 5173)...
start "HostelHub Frontend" cmd /k "cd /d %~dp0hostel-website && npm run dev"

echo.
echo Both servers are starting in separate windows.
echo   Backend:  http://localhost:5000/api/health
echo   Frontend: http://localhost:5173
echo.
pause
