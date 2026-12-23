@echo off
REM Start Django and React in the project folders. Vite opens Create Account.
start "AlzEarly backend" /D "%~dp0backend" cmd /k python manage.py runserver 127.0.0.1:8000
start "AlzEarly frontend" /D "%~dp0frontend" cmd /k npm.cmd start

