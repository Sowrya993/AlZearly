@echo off
setlocal
REM First-time setup: install dependencies, create the database, and load the nine tests.
cd /d "%~dp0backend" || goto :failed
echo [1/3] Installing Python packages...
python -m pip install -r requirements.txt || goto :failed
echo [2/3] Creating the SQLite database and loading tests...
python manage.py migrate || goto :failed
python manage.py loaddata tests.json || goto :failed
cd /d "%~dp0frontend" || goto :failed
echo [3/3] Installing React packages...
call npm.cmd ci || goto :failed
echo.
echo Setup finished. Run start.bat to open AlzEarly.
pause
exit /b 0

:failed
echo.
echo Setup stopped. Check the error above before running start.bat.
pause
exit /b 1

