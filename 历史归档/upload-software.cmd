@echo off
chcp 65001 >nul
set PATH=C:\Users\TZ\.workbuddy\binaries\node\versions\22.23.4-6;%PATH%
cd /d E:\workbuddy\2026-12-14-09-51-50\cloudflare-deploy

echo ============================================
echo   Upload software to Cloudflare R2
echo ============================================
echo.
echo Put your software file in the "software" folder first.
echo.
set /p BUCKET="Enter R2 bucket name: "
set /p FILENAME="Enter file name (with extension, e.g. MyApp.exe): "
echo.
echo Uploading %FILENAME% to bucket %BUCKET% ...
echo.
call "C:\Users\TZ\.workbuddy\binaries\node\versions\22.23.4-6\npx.cmd" wrangler r2 object put "%BUCKET%/%FILENAME%" --file "software\%FILENAME%" --remote
echo.
echo ============================================
echo   Done! Check the R2 dashboard to confirm.
echo ============================================
pause
