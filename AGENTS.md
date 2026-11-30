# AGENTS.md – FCWB Rückrunde (Prototyping-Projekt ZHAW, HS26)

Instructions for coding agents (Claude, Copilot, Codex) working in this repository.

## Project

Mobile-first web app for the individual preparation of the players of the 2nd team of FCWB
for the second half of the season ("Rückrunde").

- **Player view:** weekly overview (personal focus with a tip from the trainer, progress "x von n erledigt",
  units of the week, next open unit highlighted as "Heute", team goal) and a detail page per unit.
- **Trainer view (simple):** list of all units with status, create and edit units.
- **Main workflows:**
  - A – complete a unit and correct it: overview → unit → "Als erledigt markieren" → message with "Rückgängig";
    later "Wieder als offen markieren" on the detail page.
  - B – skip a unit: overview → unit → "Heute auslassen" → message with "Rückgängig"; later "Wieder als offen markieren".
  - C – trainer creates/edits a unit via form with validation.
- **Rules from the mockup (Übung 10):** only the explicit actions change the status; opening a page or going back is
  navigation only. "Ausgelassen" does not count as done. Status is always shown with text AND colour.
- Reference mockup and design decisions: `README.md` chapter 3.3 / 3.4.

## Stack

- SvelteKit 3 with Svelte 5 (runes mode is forced in `vite.config.js`), JavaScript (no TypeScript)
- MongoDB Atlas via the official `mongodb` driver (database `fcwbDB`)
- Deployment: Netlify (`@sveltejs/adapter-netlify`, configured in `vite.config.js` and `netlify.toml`)
- Plain CSS with CSS variables (`src/app.css`), no UI framework

## Commands

```bash
npm install          # install dependencies
npm run dev          # start dev server (http://localhost:5173)
npm run build        # production build (also run before every push)
npm run preview      # preview the production build
npm run seed         # reset the database with sample data (reads DB_URI from .env)
```

## Structure

```
src/
  env.js                       # declares the env variable DB_URI
  app.html, app.css            # HTML shell, global styles (colours = mockup)
  lib/
    db.js                      # ALL database access (one function per operation)
    status.js                  # status constants, labels, weekdays
    validation.js              # server-side validation of the unit form
    meldungen.js               # feedback messages ("Rückgängig" etc.)
    components/                # AppHeader, FokusKarte, Wochenstand, EinheitKarte,
                               # StatusBadge, Meldung, EinheitFormular
  routes/
    +page.(server.js|svelte)   # / – weekly overview, action "rueckgaengig"
    einheiten/[id]/            # unit detail, actions "erledigt", "auslassen", "offen"
    trainer/                   # trainer overview
    trainer/neu/               # create unit, action "erfassen"
    trainer/[id]/bearbeiten/   # edit unit, action "speichern"
    +error.svelte              # friendly error page (404, database errors)
scripts/seed.js                # sample data
scripts/*.bat                  # Windows helper scripts (no terminal needed): 0 install tools, 1 setup,
                               # 2 optional fallback: build check + commit with YOUR message + push (default: commit in VS Code)
docs/ki-einsatz.md             # log of AI usage (basis for README chapter 6)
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
  `aria-describedby` for errors, `role="status"`/`role="alert"` for messages.
- Imports from `src/lib` via the `#lib/...` alias.

## Rules

- **Never commit secrets.** `.env` is ignored; only `.env.example` is committed. The connection string for Netlify
  is set in the Netlify UI.
- **No new dependencies** without asking the project owner first.
- Accounts, logins and passwords (GitHub, Netlify, MongoDB Atlas) are handled by the project owner only.
- Implement step by step: main workflow first, then validation/error messages, UI polish last.
- After each working step: `npm run build` must succeed, then commit with a meaningful message
  (`feat: ...`, `fix: ...`, `refactor: ...`, `docs: ...`, `chore: ...`). One commit per step (small commits),
  so the work process stays visible in the history.
- Dates/weekdays: always compute "today" in the time zone Europe/Zurich (the Netlify server runs in UTC).
- Keep `README.md` and `docs/ki-einsatz.md` up to date when something relevant changes.
- Stay close to the reference mockup; document deviations in README chapter 3.4.1.
