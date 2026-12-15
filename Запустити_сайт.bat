@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Запуск JS NeuroLab на http://localhost:8087 ...
start "" "http://localhost:8087"
where python >nul 2>&1
if %errorlevel%==0 (
  python -m http.server 8087 --bind localhost
) else (
  npx --yes http-server -p 8087 -a localhost -c-1
)
