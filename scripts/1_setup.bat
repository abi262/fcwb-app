@echo off
rem ============================================================
rem  FCWB-App - Schritt 1: Installation, .env, Beispieldaten, Build-Test
rem  Start: Doppelklick. Ausgabe wird zusaetzlich in setup-log.txt gespeichert.
rem ============================================================
chcp 65001 >nul
cd /d "%~dp0.."
rem Use the portable tools from 0_alles_installieren.bat if present
set "PATH=%LOCALAPPDATA%\fcwb-tools\node-v26.13.1-win-x64;%LOCALAPPDATA%\fcwb-tools\git\cmd;%PATH%"

echo === FCWB-App: Installation === > setup-log.txt
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js fehlt. Bitte von https://nodejs.org installieren ^(Version 22^).
  echo Node.js fehlt >> setup-log.txt
  pause
  exit /b 1
)
for /f %%v in ('node -v') do echo Node-Version: %%v
node -v >> setup-log.txt

echo.
echo [1/5] Pakete installieren (npm install) ...
call npm install >> setup-log.txt 2>&1
if errorlevel 1 goto fehler

echo [2/5] Netlify-Adapter installieren ...
call npm i -D @sveltejs/adapter-netlify >> setup-log.txt 2>&1
if errorlevel 1 goto fehler

if exist .env goto seed
echo.
echo [3/5] Fuege jetzt deinen MongoDB-Connection-String ein
echo       (Rechtsklick = Einfuegen) und druecke Enter.
echo       Er wird nur lokal in .env gespeichert (nicht im Repo).
powershell -NoProfile -Command "$u = Read-Host 'DB_URI'; Set-Content -Path '.env' -Value ('DB_URI=' + $u.Trim()) -Encoding ascii"
echo .env erstellt >> setup-log.txt

:seed
echo [4/5] Beispieldaten in MongoDB speichern (npm run seed) ...
call npm run seed >> setup-log.txt 2>&1
if errorlevel 1 goto fehler

echo [5/5] Build testen (npm run build) ...
call npm run build >> setup-log.txt 2>&1
if errorlevel 1 goto fehler

echo === ALLES OK === >> setup-log.txt
echo.
echo ============================================================
echo  Alles OK! Die App startet jetzt auf http://localhost:5173
echo  Dieses Fenster offen lassen. Beenden mit Ctrl + C.
echo ============================================================
call npm run dev
goto ende

:fehler
echo === FEHLER === >> setup-log.txt
echo.
echo ************************************************************
echo  Es ist ein Fehler aufgetreten. Details stehen in setup-log.txt.
echo  Schreib im Chat einfach "Fehler" - Claude liest die Datei.
echo ************************************************************
pause

:ende
