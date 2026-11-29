@echo off
rem ============================================================
rem  FCWB-App - Schritt 0: Node.js und Git OHNE Admin-Rechte bereitstellen
rem  (portable Versionen von nodejs.org und git-for-windows, entpackt nach
rem  %LOCALAPPDATA%\fcwb-tools), danach automatisch 1_setup.bat starten.
rem  Start: Doppelklick. Es erscheint KEINE Abfrage "Aenderungen zulassen?".
rem ============================================================
chcp 65001 >nul
cd /d "%~dp0.."
set "TOOLS=%LOCALAPPDATA%\fcwb-tools"
set "NODEDIR=%TOOLS%\node-v26.13.1-win-x64"
set "GITDIR=%TOOLS%\git"
if not exist "%TOOLS%" mkdir "%TOOLS%"
echo === Tools bereitstellen (ohne Admin) === > install-log.txt

if exist "%NODEDIR%\node.exe" goto nodeok
echo [1/2] Node.js wird heruntergeladen und entpackt (ca. 1 Min.) ...
powershell -NoProfile -Command "$ProgressPreference='SilentlyContinue'; Invoke-WebRequest -UseBasicParsing 'https://nodejs.org/dist/v26.13.1/node-v26.13.1-win-x64.zip' -OutFile \"$env:TOOLS\node.zip\"; Expand-Archive -Force \"$env:TOOLS\node.zip\" \"$env:TOOLS\"; Remove-Item \"$env:TOOLS\node.zip\"" >> install-log.txt 2>&1
:nodeok
if not exist "%NODEDIR%\node.exe" goto fehler
echo Node.js OK >> install-log.txt

if exist "%GITDIR%\cmd\git.exe" goto gitok
echo [2/2] Git wird heruntergeladen und entpackt (ca. 1-2 Min.) ...
powershell -NoProfile -Command "$ProgressPreference='SilentlyContinue'; Invoke-WebRequest -UseBasicParsing 'https://github.com/git-for-windows/git/releases/download/v2.56.1.windows.1/PortableGit-2.56.1-64-bit.7z.exe' -OutFile \"$env:TOOLS\git.exe\"" >> install-log.txt 2>&1
"%TOOLS%\git.exe" -o"%GITDIR%" -y >> install-log.txt 2>&1
del "%TOOLS%\git.exe" >nul 2>&1
:gitok
if not exist "%GITDIR%\cmd\git.exe" goto fehler
echo Git OK >> install-log.txt

echo === Tools OK === >> install-log.txt
echo.
echo Tools bereit. Jetzt startet das Projekt-Setup ...
echo.
call "%~dp0\1_setup.bat"
goto ende

:fehler
echo === FEHLER === >> install-log.txt
echo.
echo Es ist ein Fehler aufgetreten. Schreib im Chat "Fehler" - Claude liest install-log.txt.
pause

:ende
