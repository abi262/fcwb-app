@echo off
rem ============================================================
rem  FCWB-App - Schritt 2: Git-Repository anlegen, 5 sprechende Commits, Push zu GitHub
rem  Start: Doppelklick (erst NACHDEM das leere GitHub-Repo erstellt wurde).
rem ============================================================
chcp 65001 >nul
cd /d "%~dp0"
rem Use the portable tools from 0_alles_installieren.bat if present
set "PATH=%LOCALAPPDATA%\fcwb-tools\node-v26.13.1-win-x64;%LOCALAPPDATA%\fcwb-tools\git\cmd;%PATH%"
echo === Git-Setup === > git-log.txt

where git >nul 2>nul
if errorlevel 1 (
  echo Git fehlt. Bitte von https://git-scm.com installieren.
  pause
  exit /b 1
)

rem Name and e-mail for commits in this repository (GitHub noreply address keeps the real e-mail private)
if not exist .git call git init -b main >> git-log.txt 2>&1
call git config user.name "Abilasan Somasuntharam"
call git config user.email "abi262@users.noreply.github.com"

if not exist .git call git init -b main >> git-log.txt 2>&1

call git add package.json package-lock.json .gitignore jsconfig.json vite.config.js netlify.toml .env.example src/env.js src/app.html src/app.css static src/lib/index.js 0_alles_installieren.bat 1_setup.bat 2_git_push.bat >> git-log.txt 2>&1
call git commit -m "chore: set up SvelteKit project with Netlify adapter" >> git-log.txt 2>&1
call git add src/lib/db.js src/lib/status.js scripts >> git-log.txt 2>&1
call git commit -m "feat: add MongoDB access and seed data" >> git-log.txt 2>&1
call git add src/routes/+layout.svelte src/routes/+page.server.js src/routes/+page.svelte src/routes/+error.svelte src/routes/einheiten src/lib/meldungen.js src/lib/components >> git-log.txt 2>&1
call git commit -m "feat: weekly overview and unit detail with status actions and undo (workflows A and B)" >> git-log.txt 2>&1
call git add src/routes/trainer src/lib/validation.js >> git-log.txt 2>&1
call git commit -m "feat: trainer area to create and edit units with server-side validation" >> git-log.txt 2>&1
call git add AGENTS.md CLAUDE.md README.md docs >> git-log.txt 2>&1
call git commit -m "docs: add AGENTS.md, README with benchmark and AI log" >> git-log.txt 2>&1

echo --- git status --- >> git-log.txt
call git status >> git-log.txt 2>&1
echo --- git log --- >> git-log.txt
call git log --oneline >> git-log.txt 2>&1

rem Safety check: .env must never be tracked
call git ls-files .env | findstr /r "." >nul
if not errorlevel 1 (
  echo ACHTUNG: .env ist im Repo! Abbruch. >> git-log.txt
  echo ACHTUNG: .env ist im Repo! Abbruch - bitte Claude Bescheid geben.
  pause
  exit /b 1
)

set REPOURL=https://github.com/abi262/fcwb-app.git
if "%REPOURL%"=="__REPO_URL__" set /p REPOURL=GitHub-Repo-URL (z. B. https://github.com/NAME/fcwb-app.git):

call git remote remove origin >nul 2>&1
call git remote add origin %REPOURL% >> git-log.txt 2>&1
echo.
echo Push zu GitHub ... (falls sich ein Login-Fenster oeffnet: dort selbst anmelden)
call git push -u origin main >> git-log.txt 2>&1
if errorlevel 1 (
  echo === FEHLER beim Push === >> git-log.txt
  echo Fehler beim Push. Details in git-log.txt - schreib im Chat "Fehler".
  pause
  exit /b 1
)
echo === PUSH OK === >> git-log.txt
echo.
echo Fertig! Code ist auf GitHub. Schreib im Chat "fertig".
pause
