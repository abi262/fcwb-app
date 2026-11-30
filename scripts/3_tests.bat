@echo off
rem ============================================================
rem  FCWB-App - Unit-Tests ausfuehren (Vitest).
rem  Beim ersten Mal wird Vitest installiert (Hotspot noetig).
rem  Start: Doppelklick. Ergebnis zusaetzlich in test-log.txt.
rem ============================================================
chcp 65001 >nul
cd /d "%~dp0.."
set "PATH=%LOCALAPPDATA%\fcwb-tools\node-v26.13.1-win-x64;%LOCALAPPDATA%\fcwb-tools\git\cmd;%PATH%"

if exist "node_modules\vitest" goto tests
echo Vitest wird einmalig installiert ...
call npm i -D vitest > test-log.txt 2>&1
if errorlevel 1 (
  echo Installation fehlgeschlagen - Hotspot an? Details in test-log.txt.
  pause
  exit /b 1
)

:tests
echo Tests laufen ...
call npm run test >> test-log.txt 2>&1
if errorlevel 1 (
  echo === TESTS FEHLGESCHLAGEN === >> test-log.txt
  echo Mindestens ein Test ist fehlgeschlagen. Schreib im Chat "Fehler".
  pause
  exit /b 1
)
echo === TESTS OK === >> test-log.txt
echo Alle Tests bestanden!
pause
