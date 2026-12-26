@echo off
setlocal EnableExtensions
title BUYWISE - Local Server
cd /d "%~dp0"

set PORT=8000
echo.
echo  ==========================================
echo   BUYWISE - Legal Awareness for Online Shopping
echo   Starting local server on port %PORT%...
echo  ==========================================
echo.

where node >nul 2>nul
if %errorlevel%==0 (
  echo Using Node.js server...
  start "" "http://localhost:%PORT%/"
  node server.js %PORT%
  goto :eof
)

where py >nul 2>nul
if %errorlevel%==0 (
  echo Using Python server...
  start "" "http://localhost:%PORT%/"
  py -3 -m http.server %PORT%
  goto :eof
)

where python >nul 2>nul
if %errorlevel%==0 (
  echo Using Python server...
  start "" "http://localhost:%PORT%/"
  python -m http.server %PORT%
  goto :eof
)

echo ERROR: Neither Node.js nor Python was found on PATH.
echo Please install Node.js (https://nodejs.org) or Python (https://python.org)
echo Then run this file again.
echo.
pause
