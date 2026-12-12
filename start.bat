@echo off
cd /d "%~dp0"
if not defined OPIC_PORT set OPIC_PORT=8765
echo Open http://127.0.0.1:%OPIC_PORT% in Chrome or Edge after the server starts.
"%~dp0.venv\Scripts\python.exe" "%~dp0app.py"
pause
