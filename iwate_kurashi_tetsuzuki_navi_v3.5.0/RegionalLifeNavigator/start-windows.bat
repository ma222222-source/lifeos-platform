@echo off
setlocal
cd /d "%~dp0"

echo.
echo いわて地域くらし手続きナビ v4.0.0 を起動します。
echo この黒い画面は、サイトを使っている間は閉じないでください。
echo.

where py >nul 2>nul
if %errorlevel%==0 (
  start "" cmd /c "timeout /t 2 /nobreak >nul & start http://localhost:8000/"
  py -m http.server 8000
  goto :end
)

where python >nul 2>nul
if %errorlevel%==0 (
  start "" cmd /c "timeout /t 2 /nobreak >nul & start http://localhost:8000/"
  python -m http.server 8000
  goto :end
)

echo Pythonが見つかりません。
echo Microsoft Storeまたはpython.orgからPython 3をインストールしてください。
echo.
pause

:end
endlocal
