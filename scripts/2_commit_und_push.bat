@echo off
rem ============================================================
rem  FCWB-App - Optionaler Ersatz, falls Committen in VS Code nicht geht.
rem  Standard ist: selbst in VS Code committen (Source Control).
rem  Dieses Skript prueft den Build, fragt nach DEINER Commit-Message
rem  (keine fest eingetragenen Nachrichten) und pusht dann.
rem ============================================================
chcp 65001 >nul
cd /d "%~dp0.."
set "PATH=%LOCALAPPDATA%\fcwb-tools\node-v26.13.1-win-x64;%LOCALAPPDATA%\fcwb-tools\git\cmd;%PATH%"
echo === Commit und Push === > git-log.txt

echo Build wird geprueft ...
call npm run build > build-log.txt 2>&1
if errorlevel 1 (
  echo === BUILD FEHLGESCHLAGEN - nichts committet === >> git-log.txt
  echo Der Build ist fehlgeschlagen, es wurde nichts committet. Details in build-log.txt.
  pause
  exit /b 1
)

call git status --short
echo.
set "MSG="
set /p MSG=Commit-Message (z. B. fix: ...):
if "%MSG%"=="" (
  echo Keine Message eingegeben - Abbruch.
  pause
  exit /b 1
)

call git add -A >> git-log.txt 2>&1
rem Safety check: .env must never be committed
call git diff --cached --name-only | findstr /x ".env" >nul
if not errorlevel 1 (
  call git reset -q .env
  echo ACHTUNG: .env war vorgemerkt und wurde wieder entfernt. >> git-log.txt
)
call git commit -m "%MSG%" >> git-log.txt 2>&1
call git push >> git-log.txt 2>&1
if errorlevel 1 (
  echo === FEHLER beim Push === >> git-log.txt
  echo Fehler beim Push - Hotspot an? Details in git-log.txt.
  pause
  exit /b 1
)
call git log --oneline -3 >> git-log.txt 2>&1
echo === PUSH OK === >> git-log.txt
echo Fertig! Netlify deployt jetzt automatisch.
pause
