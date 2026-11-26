# backend/ejecutar_vencimiento_reservas.bat

Automatización de Windows para ejecutar las instrucciones indicadas.

[Abrir el archivo del proyecto](../../backend/ejecutar_vencimiento_reservas.bat)

4 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` @echo off ` | Configura o emite un mensaje. |
| 3 | ` cd /d C:\xampp\htdocs\BoviMec\backend ` | Cambia el directorio de trabajo del script. |
| 5 | ` "C:\xampp\htdocs\BoviMec\backend\venv\Scripts\python.exe" manage.py vencer_reservas ` | Ejecuta la orden ` "c:\xampp\htdocs\bovimec\backend\venv\scripts\python.exe" ` con los argumentos indicados. |
| 7 | ` exit /b %ERRORLEVEL% ` | Ejecuta la orden ` exit ` con los argumentos indicados. |
