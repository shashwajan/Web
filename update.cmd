@echo off
setlocal DisableDelayedExpansion
cd /d "%~dp0"

set "LOG=%~dp0update.log"
echo === UPDATE RUN: %DATE% %TIME% === > "%LOG%"
echo Working dir: %CD% >> "%LOG%"

echo [1/6] Checking files and extensions...
dir /b /a >> "%LOG%" 2>&1
if exist "index" if not exist "index.html" (
  ren "index" "index.html" >> "%LOG%" 2>&1
  echo Renamed index -> index.html
)
if exist "style" if not exist "style.css" (
  ren "style" "style.css" >> "%LOG%" 2>&1
  echo Renamed style -> style.css
)
if exist "styles" if not exist "styles.css" (
  ren "styles" "styles.css" >> "%LOG%" 2>&1
  echo Renamed styles -> styles.css
)
if exist "favicon" if not exist "favicon.svg" (
  ren "favicon" "favicon.svg" >> "%LOG%" 2>&1
  echo Renamed favicon -> favicon.svg
)
if exist "main" if not exist "main.js" (
  ren "main" "main.js" >> "%LOG%" 2>&1
  echo Renamed main -> main.js
)
if exist "projects" if not exist "projects.js" (
  ren "projects" "projects.js" >> "%LOG%" 2>&1
  echo Renamed projects -> projects.js
)

echo [2/6] Verifying core assets and HTML references...
for %%F in (index.html favicon.svg portfolio-data.json manifest.webmanifest) do (
  if not exist "%%F" (
    echo [WARN] Missing %%F >> "%LOG%"
    echo [WARN] Missing %%F
  )
)
if not exist "style.css" if not exist "styles.css" (
  echo [WARN] Neither style.css nor styles.css found >> "%LOG%"
  echo [WARN] Neither style.css nor styles.css found
)
if exist "index.html" (
  findstr /i "href= src=" index.html >> "%LOG%" 2>&1
)

echo [3/6] Clearing stale Git index lock if no git.exe is running...
if exist ".git\index.lock" (
  tasklist /FI "IMAGENAME eq git.exe" 2>nul | find /I "git.exe" >nul
  if errorlevel 1 (
    del /f /q ".git\index.lock" >> "%LOG%" 2>&1
    echo Removed stale .git\index.lock
  ) else (
    echo [SKIP] git.exe is currently running; kept .git\index.lock
  )
)

echo [4/6] Checking Git & staging changes...
where git >nul 2>nul
if errorlevel 1 (
  echo [SKIP] git not found in PATH >> "%LOG%"
  echo [SKIP] git not found in PATH
  goto :deploy
)
if not exist ".git" (
  echo [SKIP] Not a git repository >> "%LOG%"
  goto :deploy
)
git add -A >> "%LOG%" 2>&1
git diff --cached --quiet
if errorlevel 1 (
  git commit -m "Update portfolio files" >> "%LOG%" 2>&1
  git push origin main >> "%LOG%" 2>&1
  if errorlevel 1 (
    echo [WARN] git push failed; see update.log
  ) else (
    echo Pushed changes to origin/main
  )
) else (
  echo No staged changes to commit
)

:deploy
echo [5/6] Deploying with Vercel CLI if available...
where vercel >nul 2>nul
if errorlevel 1 (
  echo [SKIP] vercel CLI not found in PATH >> "%LOG%"
  echo [SKIP] vercel CLI not found in PATH. Install: npm i -g vercel
  goto :done
)
call vercel --prod --yes >> "%LOG%" 2>&1
if errorlevel 1 (
  echo [WARN] vercel --prod returned an error; see update.log
) else (
  echo Vercel production deploy completed
)

:done
echo [6/6] Done. Log saved to "%LOG%"
if "%~1"=="" pause
exit /b 0