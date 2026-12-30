# AGENTS.md – FCWB Rückrunde (Prototyping-Projekt ZHAW, HS26)

Instructions for coding agents (Claude, Copilot, Codex) working in this repository.

## Project

Mobile-first web app for the individual preparation of the players of the 2nd team of FCWB
for the second half of the season ("Rückrunde").

- **Player view:** weekly overview (personal focus with a tip from the trainer, progress "x von n erledigt",
  units of the week, next open unit highlighted in yellow, team goal) and a detail page per unit.
  The highlight is labelled **"Heute" only if the unit is planned for today's weekday**, otherwise
  "Nächste · <weekday>" (later this week) or "Nachholen · <weekday>" (day already passed).
- **Trainer view (simple):** list of all units with status; create, edit and delete units
  (delete only after a confirmation step, `?loeschen=1`).
- **Main workflows:**
  - A – complete a unit and correct it: overview → unit → "Als erledigt markieren" → message with "Rückgängig";
    later "Wieder als offen markieren" on the detail page.
  - B – skip a unit: overview → unit → "Heute auslassen" (or "Auslassen" on another day) → neutral info message
    with "Rückgängig"; later "Wieder als offen markieren".
  - C – trainer creates/edits a unit via form with validation, or deletes it after confirmation.
- **Rules from the mockup (Übung 10):** only the explicit actions change the status; opening a page or going back is
  navigation only. "Ausgelassen" does not count as done and is never praised. Status is always shown with text AND
  colour. A status message from the URL is only shown if it matches the unit's current status.
- **Season points (Paket 07, README 4.1.8, trainer decision 20.12.2026):** 20 status points at most once a week for
  erledigt, ersetzt or a Pause-Woche; "ausgelassen" gives **0** status points and never deducts points already earned;
  10 for the weekly quiz, 10 for the weekly review (each independent of training); at most 40 a week and 480 a season,
  rank thresholds unchanged. "Ausgelassen" stays neutral: sober message, no praise, no blame, no animation.
  No retroactive recalculation of existing accounts without a decision. A wrong quiz
  answer shows an explanation and costs no points. Quiz and review are saved once (idempotent).
- **Trainer release (README 4.1.9, 4.1.12):** players only ever see the released team week and only released exercise
  clips whose file exists; the text instructions are always visible.
- Reference mockup and design decisions: `README.md` chapter 3.3 / 3.4.

## Stack

- SvelteKit 3 with Svelte 5 (runes mode is forced in `vite.config.js`), JavaScript (no TypeScript)
- MongoDB Atlas via the official `mongodb` driver (database `fcwbDB`; `DB_NAME` selects another one: `fcwbDB_test` for E2E tests, `fcwbDB_preview` for Netlify deploy previews)
- Deployment: Netlify (`@sveltejs/adapter-netlify`, configured in `vite.config.js` and `netlify.toml`)
- Plain CSS with CSS variables (`src/app.css`), no UI framework

## Commands

```bash
npm install          # install dependencies
npm run dev          # start dev server (http://localhost:5173)
npm run build        # production build (also run before every push)
npm run preview      # preview the production build
npm run seed         # reset the database with sample data (reads DB_URI and optional DB_NAME from .env)
npm run auswertung   # usability test: Markdown tables from docs/usability/resultate.json
npm run test         # unit tests (Vitest, src/lib/*.test.js)
npm run test:e2e     # end-to-end tests (Playwright, iPhone + Desktop), always against fcwbDB_test
npm run lint         # Prettier check + ESLint
npm run format       # format all files with Prettier
npm run check        # svelte-check (types and Svelte warnings, must be 0)
```

## Structure

```
src/
  env.js                       # declares DB_URI, DB_NAME (static, default fcwbDB), FCWB_HEUTE and FCWB_SAISONTAG (tests only)
  app.html, app.css            # HTML shell, global styles (colours = mockup)
  lib/
    db.js                      # ALL database access (one function per operation)
    status.js                  # status constants, labels, weekdays, hervorhebungLabel() ("Heute" / "Nächste · …")
    formular.js                # attachment sperreBeimSenden(): lock the submit button while saving
    server/heute.js            # today's weekday (Europe/Zurich, or FCWB_HEUTE in tests), saisonTag() = date for games/trainings
    wochenwechsel.js           # progress of earlier weeks, derived when a player is read; nothing is written back
    validation.js              # server-side validation of the unit form
    meldungen.js               # feedback messages ("Rückgängig" etc.), only shown if they match the status
    cookies.js                 # cookie names (short-lived delete message, set only by the delete action)
    kabine.js, wochenaufgaben.js, teamwoche.js, timer.js, spielerkarte.js, uebungsvideos.js
                               # Anpfiff preview (README 4.1.5–4.1.12): pure functions with unit tests
    server/einstellungen.js    # motion setting cookie (page /mehr)
    *.test.js                  # Vitest unit tests for the pure helpers
    components/                # AppHeader, FokusKarte, Wochenstand, EinheitKarte,
                               # StatusBadge, Meldung, EinheitFormular
  routes/
    +page.(server.js|svelte)   # / – weekly overview, action "rueckgaengig"
    einheiten/[id]/            # unit detail, actions "erledigt", "auslassen", "offen"
    trainer/                   # trainer overview
    trainer/neu/               # create unit, action "erfassen"
    trainer/[id]/bearbeiten/   # edit unit, actions "speichern" and "loeschen" (after confirmation ?loeschen=1)
    +error.svelte              # friendly German error page (404, database errors)
vitest.config.js               # test config (plain JS helpers only, no SvelteKit plugin)
scripts/seed.js                # CLI: reset a database with the sample data
scripts/seed-data.js           # sample data + seedDatabase() (used by seed.js, E2E tests, deploy previews)
scripts/auswertung*.js         # usability evaluation (CLI, pure logic, Vitest tests with made-up example data)
tests/e2e/                     # Playwright tests; fixtures.js resets fcwbDB_test before every test
playwright.config.js           # iPhone 13 + Desktop Chrome, fixed weekday FCWB_HEUTE=Mi and FCWB_SAISONTAG=2027-02-17, production build
.github/workflows/ci.yml       # CI on every push/PR: lint, check, unit tests, build, E2E (MongoDB container)
docs/ki-einsatz.md             # log of AI usage (basis for README chapter 6)
docs/usability-test.md         # test plan and evaluation template for the usability test (SW14)
docs/lighthouse/               # Lighthouse reports and accessibility check
```

## Conventions

- **Language:** UI texts in German (Swiss spelling: «ss» instead of «ß», guillemets «»). Code, identifiers of
  technical helpers and comments in English; domain names stay German (`einheit`, `spieler`, `wochentag`).
- **Svelte 5 runes only:** `$props()`, `$derived()`, `$state()`. No `export let`, no stores.
- **Data flow like in the course (Übung 6):** `load` in `+page.server.js` → `data` prop; changes only via
  **form actions** (`<form method="POST" action="?/name">`), then `redirect(303, ...)` with a message in the URL.
  No client-side fetch calls.
- **Database:** only `src/lib/db.js` talks to MongoDB. Functions return `null`/`false` on errors; routes turn this
  into `error(...)` (load) or `fail(...)` (actions) with a clear German message.
- **Validation:** always on the server (`validation.js`), form uses `novalidate`, errors shown below each field,
  entered values are kept.
- **Accessibility:** buttons/links at least 44–48 px high, labels for all inputs, `aria-invalid` +
  `aria-describedby` for errors, `role="status"`/`role="alert"` for messages, focus ring with contrast ≥ 3:1
  (light accent colour `--akzent-text` on the dark design). Dark design via colour roles in `src/app.css`: use the
  roles (`--weiss` = surface, `--auf-farbe` = text on colour, `--akzent-text` = links), never fixed colours; every
  page must pass `tests/e2e/design.spec.js` (axe incl. contrast, no horizontal scrolling at 360 px).
- **Message types:** `erfolg` (green ✓), `info` (neutral grey, e.g. after skipping), `fehler` (red).
- Imports from `src/lib` via the `#lib/...` alias.

## Rules

- **Never commit secrets.** `.env` is ignored; only `.env.example` is committed. The connection string for Netlify
  is set in the Netlify UI.
- **No new dependencies** without asking the project owner first.
- Accounts, logins and passwords (GitHub, Netlify, MongoDB Atlas) are handled by the project owner only.
- Implement step by step: main workflow first, then validation/error messages, UI polish last.
- **Workflow since 04.12.2026:** one GitHub issue per work package; work on a feature branch, never directly on
  `main`. The agent commits small, meaningful steps after each working change and references the issue
  (e.g. `fix: heute label #3`, prefixes `feat:`, `fix:`, `refactor:`, `test:`, `docs:`, `chore:`, `ci:`, `style:`).
  The project owner reviews the pull request (CI + Netlify deploy preview) and merges it.
- Before a commit: `npm run lint`, `npm run check`, `npm run test` must succeed; before a push also
  `npm run test:e2e`.
- Push rarely: every Netlify build costs credits (docs-only changes are skipped via `netlify.toml`).
- Dates/weekdays: always compute "today" in the time zone Europe/Zurich (the Netlify server runs in UTC).
- Keep `README.md` and `docs/ki-einsatz.md` up to date when something relevant changes.
- Stay close to the reference mockup; document deviations in README chapter 3.4.1.
