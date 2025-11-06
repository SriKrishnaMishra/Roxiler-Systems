@echo off
REM Store Rating Web App - Installation Script for Windows

echo.
echo ========================================
echo Store Rating Web App - Setup
echo ========================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo ✓ Node.js is installed
echo.

REM Check if npm is installed
npm --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: npm is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo ✓ npm is installed
echo.

REM Install backend dependencies
echo Installing backend dependencies...
cd backend
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install backend dependencies
    pause
    exit /b 1
)
echo ✓ Backend dependencies installed
cd ..
echo.

REM Install frontend dependencies
echo Installing frontend dependencies...
cd frontend
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install frontend dependencies
    pause
    exit /b 1
)
echo ✓ Frontend dependencies installed
cd ..
echo.

echo ========================================
echo Installation Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Create PostgreSQL database:
echo    - Open Command Prompt
echo    - Run: psql -U postgres
echo    - Run: CREATE DATABASE store_rating_db;
echo    - Run: \q
echo.
echo 2. Update backend/.env with your database credentials
echo.
echo 3. Run database migrations:
echo    - cd backend
echo    - npm run prisma:migrate
echo.
echo 4. Start backend:
echo    - cd backend
echo    - npm run dev
echo.
echo 5. Start frontend (in new terminal):
echo    - cd frontend
echo    - npm start
echo.
echo For detailed setup instructions, see QUICK_START.md
echo.
pause
