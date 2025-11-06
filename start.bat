@echo off
REM Store Rating Web App - Startup Script

echo.
echo ========================================
echo Store Rating Web App - Starting...
echo ========================================
echo.

REM Check if backend/.env exists
if not exist "backend\.env" (
    echo ERROR: backend/.env file not found!
    echo Please create backend/.env with your database credentials
    echo See backend/.env.example for reference
    pause
    exit /b 1
)

echo Starting backend server...
start cmd /k "cd backend && npm run dev"

timeout /t 3 /nobreak

echo Starting frontend server...
start cmd /k "cd frontend && npm start"

echo.
echo ========================================
echo Servers starting...
echo ========================================
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Press Ctrl+C in each terminal to stop
echo.
pause
