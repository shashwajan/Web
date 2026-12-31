@echo off
cd /d C:\Users\v\Web || exit /b 1
git add . || exit /b 1
git commit -m "code update" || exit /b 1
git push || exit /b 1
timeout /t 25 /nobreak >nul
vercel --prod --yes
