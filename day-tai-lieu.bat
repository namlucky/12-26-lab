@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo ======================================================
echo   12/26 LAB - CAP NHAT & DAY RIENG KHO TAI LIEU
echo ======================================================
echo.

echo [1/4] Quet thu muc docs\ va dong bo js/documents-data.js...
node "%~dp0scripts\sync-docs.js"
if errorlevel 1 goto :err

echo.
echo [2/4] Chi chon cac tep tai lieu (docs/, js/documents-data.js, tai-lieu.html)...
git add docs/ js/documents-data.js tai-lieu.html
if errorlevel 1 goto :err

git diff --cached --quiet
if %errorlevel%==0 (
  echo Khong co thay doi nao trong kho tai lieu de day len GitHub!
  pause
  exit /b 0
)

echo.
echo [3/4] Commit & Dong bo voi GitHub (--rebase --autostash)...
git commit -m "update tai lieu"
if errorlevel 1 goto :err

git pull --rebase --autostash
if errorlevel 1 goto :err

echo.
echo [4/4] Day kho tai lieu len GitHub...
git push
if errorlevel 1 goto :err

echo.
echo ======================================================
echo   Sugoiiii!! DA DAY TAI LIEU THANH CONG!
echo   Xem tai: https://namlucky.github.io/12-26-lab/tai-lieu.html
echo ======================================================
pause
exit /b 0

:err
echo.
echo [LOI] Co su co xay ra. Hay kiem tra thong bao o tren!
pause
exit /b 1
