@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo ======================================================
echo   12/26 LAB - TU DONG DAY CODE LEN GITHUB
echo ======================================================
echo.

set /p MSG=Nhap ghi chu commit (bo trong va nhan Enter de dung "update code"): 
if "%MSG%"=="" set MSG=update code

echo.
echo [1/4] git add .
git add .
if errorlevel 1 goto :err

echo.
echo [2/4] git commit -m "%MSG%"
git commit -m "%MSG%"

echo.
echo [3/4] git pull --rebase
git pull --rebase
if errorlevel 1 goto :err

echo.
echo [4/4] git push
git push
if errorlevel 1 goto :err

echo.
echo ======================================================
echo   Ahhh kimochi~~~ Web se cap nhat sau ~30-60 giay tai:
echo   https://namlucky.github.io/12-26-lab/
echo ======================================================
pause
exit /b 0

:err
echo.
echo [LOI] Co su co xay ra khi chay lenh Git. Hay kiem tra thong bao o tren!
pause
exit /b 1
