@echo off
echo ============================================================
echo   STARTING CAREERFLOW PORTAL AND TESTING SUITE
echo ============================================================
echo.

:: 1. Compile Java files
echo [1/4] Compiling Java classes...
javac MockServer.java RunApiTests.java
if %errorlevel% neq 0 (
    echo [ERROR] Java compilation failed! Please ensure JDK is installed and configured on your system PATH.
    pause
    exit /b %errorlevel%
)
echo.

:: 2. Launch Mock Server in background
echo [2/4] Starting Mock API Server on port 8000 (in background)...
start /B java MockServer > mock_server.log 2>&1
echo Mock Server started in background. Logs redirected to mock_server.log.
echo.

:: 3. Launch Web Application in default browser
echo [3/4] Opening Interactive Job Portal in your web browser...
start index.html
echo.

:: 4. Wait a moment for server to start, then run API automation tests
echo [4/4] Waiting 2 seconds for server initialization...
timeout /t 2 > nul

echo Running API Automation Test Suite:
echo ------------------------------------------------------------
java RunApiTests
echo ------------------------------------------------------------
echo.
echo Press any key to stop the Mock Server and exit...
pause > nul

:: Clean up background server process running on port 8000
echo.
echo Stopping Mock Server...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr ":8000" ^| findstr "LISTENING"') do (
    taskkill /F /PID %%a > nul 2>&1
)
echo Server stopped. Execution complete!
