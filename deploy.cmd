@echo off
chcp 65001 >nul
rem 自动定位到本脚本所在目录（项目根目录），移动项目后依然可用
cd /d "%~dp0"
set PATH=C:\Users\TZ\.workbuddy\binaries\node\versions\22.23.4-6;%PATH%
echo ============================================
echo   Deploying website to Cloudflare Workers
echo   Project: %cd%
echo ============================================
echo.
call "C:\Users\TZ\.workbuddy\binaries\node\versions\22.23.4-6\npx.cmd" wrangler deploy
echo.
echo ============================================
echo   Done! Visit https://tianzhusi.ccwu.cc
echo ============================================
pause
