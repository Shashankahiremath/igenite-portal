@echo off
title IGENITE - National Schemes and Scholarships Portal
echo ========================================================
echo   Starting IGENITE Indian Government Schemes Portal
echo ========================================================
echo.
cd /d "%~dp0"

echo Starting Development Server at http://localhost:5173/ ...
echo Press Ctrl+C in this window when you want to stop the server.
echo.
call npm.cmd run dev -- --open --host
pause
