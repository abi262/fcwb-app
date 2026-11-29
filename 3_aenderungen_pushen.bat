@echo off
rem ============================================================
rem  FCWB-App - Aenderungen committen und zu GitHub pushen (Netlify deployt danach automatisch)
rem  Start: Doppelklick. Die Commit-Message steht unten in COMMITMSG.
rem ============================================================
chcp 65001 >nul
cd /d "%~dp0"
set "PATH=%LOCALAPPDATA%\fcwb-tools\node-v26.13.1-win-x64;%LOCALAPPDATA%\fcwb-tools\git\cmd;%PATH%"
set "COMMITMSG=docs: add live app link, live test results and setup notes to AI log"
echo === Aenderungen pushen === > git-log.txt
call git add -A >> git-log.txt 2>&1
rem Safety check: .env must never be committed
call git diff --cached --name-only | findstr /x ".env" >nul
if not errorlevel 1 (
  call git reset -q .env
  echo ACHTUNG: .env war vorgemerkt und wurde wieder entfernt. >> git-log.txt
)
call git commit -m "%COMMITMSG%" >> git-log.txt 2>&1
call git push >> git-log.txt 2>&1
if errorlevel 1 (
  echo === FEHLER beim Push === >> git-log.txt
  echo Fehler beim Push - schreib im Chat "Fehler".
  pause
  exit /b 1
)
call git log --oneline -3 >> git-log.txt 2>&1
echo === PUSH OK === >> git-log.txt
echo Fertig! Netlify deployt jetzt automatisch die neue Version.
pause
