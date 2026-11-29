@echo off
rem ============================================================
rem  FCWB-App - Kleine Commits (ein Commit pro Arbeitsschritt) und Push zu GitHub.
rem  Netlify deployt danach automatisch. Start: Doppelklick.
rem  Die Schritte unten werden vom Agenten pro Arbeitspaket angepasst.
rem ============================================================
chcp 65001 >nul
cd /d "%~dp0.."
set "PATH=%LOCALAPPDATA%\fcwb-tools\node-v26.13.1-win-x64;%LOCALAPPDATA%\fcwb-tools\git\cmd;%PATH%"
echo === Commits und Push === > git-log.txt

rem --- Erst pruefen, ob der Build funktioniert (sonst nichts committen) ---
echo Build wird geprueft ...
call npm run build > build-log.txt 2>&1
if errorlevel 1 (
  echo === BUILD FEHLGESCHLAGEN - nichts committet === >> git-log.txt
  echo Der Build ist fehlgeschlagen, es wurde nichts committet. Schreib im Chat "Fehler".
  pause
  exit /b 1
)
echo Build OK >> git-log.txt

rem --- Schritt 1: Hilfsskripte aus dem Hauptordner nach scripts/ verschieben ---
for %%f in (0_alles_installieren.bat 1_setup.bat 2_git_push.bat 3_aenderungen_pushen.bat) do (
  if exist "%%f" call git rm -q -f "%%f" >> git-log.txt 2>&1
  if exist "%%f" del "%%f"
)
call git add .gitignore scripts/0_alles_installieren.bat scripts/1_setup.bat scripts/2_commit_und_push.bat >> git-log.txt 2>&1
call git commit -m "chore: move Windows helper scripts to scripts/" >> git-log.txt 2>&1

rem --- Schritt 2: Wochentag-Logik ---
call git add src/lib/status.js >> git-log.txt 2>&1
call git commit -m "feat: compute today's weekday in Europe/Zurich and find the next open unit" >> git-log.txt 2>&1

rem --- Schritt 3: Anzeige "Heute" / "Naechste" / "Nachholen" ---
call git add src/lib/components/EinheitKarte.svelte src/routes/+page.server.js src/routes/+page.svelte "src/routes/einheiten" src/lib/meldungen.js >> git-log.txt 2>&1
call git commit -m "fix: show 'Heute' only on the planned weekday, otherwise 'Naechste' or 'Nachholen'" >> git-log.txt 2>&1

rem --- Schritt 4: Doku ---
call git add README.md AGENTS.md docs >> git-log.txt 2>&1
call git commit -m "docs: document weekday highlight, commit rule and review corrections" >> git-log.txt 2>&1

rem Safety check: .env must never be tracked
call git ls-files .env | findstr /r "." >nul
if not errorlevel 1 (
  echo ACHTUNG: .env ist im Repo! Abbruch. >> git-log.txt
  echo ACHTUNG: .env ist im Repo - bitte Claude Bescheid geben.
  pause
  exit /b 1
)

call git push >> git-log.txt 2>&1
if errorlevel 1 (
  echo === FEHLER beim Push === >> git-log.txt
  echo Fehler beim Push - Hotspot an? Schreib im Chat "Fehler".
  pause
  exit /b 1
)
echo --- git status --- >> git-log.txt
call git status --short >> git-log.txt 2>&1
call git log --oneline -6 >> git-log.txt 2>&1
echo === PUSH OK === >> git-log.txt
echo Fertig! Netlify deployt jetzt automatisch die neue Version.
pause
