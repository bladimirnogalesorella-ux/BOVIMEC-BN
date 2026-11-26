
@echo off
cd /d C:\xampp\htdocs\BoviMec\backend

"C:\xampp\htdocs\BoviMec\backend\venv\Scripts\python.exe" manage.py vencer_reservas

exit /b %ERRORLEVEL%
