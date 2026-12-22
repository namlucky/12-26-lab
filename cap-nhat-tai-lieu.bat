@echo off
chcp 65001 >nul
echo ======================================================
echo   12/26 LAB - TU DONG CAP NHAT KHO TAI LIEU
echo ======================================================
echo Dang quet cac thu muc trong docs\ (toan, li, tin, anh, ngu-van, ktpl, su, dia)...
echo.
node "%~dp0scripts\sync-docs.js"
echo.
echo Hoan tat! Ban hay tai lai trang tai-lieu.html (Ctrl + F5) de xem tai lieu moi.
pause
