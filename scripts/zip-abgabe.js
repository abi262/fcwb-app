// Creates the ZIP of the repository for the final submission (docs/abgabe-checkliste.md).
// Uses `git archive`: only versioned files, so node_modules, .env, build output and test reports
// (playwright-report, test-results) are never included. The ZIP is written OUTSIDE the repository.
//
// Usage: npm run zip-abgabe [-- --ref main] [-- --ziel ../abgabe]
// Only Node built-ins, no dependencies.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, statSync } from 'node:fs';
import path from 'node:path';

function argument(name, standard) {
	const i = process.argv.indexOf(`--${name}`);
	return i > -1 && process.argv[i + 1] ? process.argv[i + 1] : standard;
}

// Git: GIT variable, the portable installation of this project (README 6.1) or git from the PATH
function gitBefehl() {
	if (process.env.GIT) return process.env.GIT;
	const portabel = path.join(process.env.LOCALAPPDATA ?? '', 'fcwb-tools', 'git', 'cmd', 'git.exe');
	return existsSync(portabel) ? portabel : 'git';
}
const GIT = gitBefehl();
const git = (...args) =>
	execFileSync(GIT, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();

// Never in the ZIP (already excluded because they are not versioned; listed again as a safety net)
const AUSSCHLIESSEN = [
	'node_modules',
	'.env',
	'build',
	'.svelte-kit',
	'.netlify',
	'playwright-report',
	'test-results',
	'blob-report'
];
// Must be in the ZIP
const PFLICHT = ['README.md', 'AGENTS.md', 'package.json', 'src/', 'docs/', 'tests/'];

const repo = git('rev-parse', '--show-toplevel');
const ref = argument('ref', 'main');
const ziel = path.resolve(repo, argument('ziel', '../abgabe'));

const relativ = path.relative(repo, ziel);
if (relativ === '' || (!relativ.startsWith('..') && !path.isAbsolute(relativ))) {
	console.error(`Der Zielordner muss ausserhalb des Repositorys liegen: ${ziel}`);
	process.exit(1);
}

const sha = git('rev-parse', '--short', `${ref}^{commit}`);
// Warning if the local branch is behind GitHub (local main was behind origin/main before)
try {
	const remote = git('rev-parse', '--short', `origin/${ref}^{commit}`);
	if (remote !== sha) {
		console.warn(
			`Achtung: ${ref} (${sha}) ist nicht gleich origin/${ref} (${remote}). ` +
				`Zuerst «git fetch» und ${ref} aktualisieren oder --ref origin/${ref} verwenden.`
		);
	}
} catch {
	// no remote branch with this name: nothing to compare
}

const datum = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Zurich' });
mkdirSync(ziel, { recursive: true });
const datei = path.join(ziel, `fcwb-app-${datum}-${sha}.zip`);

git(
	'-C',
	repo,
	'archive',
	'--format=zip',
	`--prefix=fcwb-app/`,
	`--output=${datei}`,
	ref,
	'--',
	'.',
	...AUSSCHLIESSEN.map((p) => `:(exclude)${p}`)
);

// Check the content with the tar of Windows/macOS/Linux (bsdtar reads ZIP files)
let eintraege = null;
try {
	eintraege = execFileSync('tar', ['-tf', datei], { encoding: 'utf8' })
		.split(/\r?\n/)
		.filter(Boolean)
		.map((e) => e.replace(/^fcwb-app\//, ''));
} catch {
	console.warn('Inhalt nicht geprüft (tar nicht gefunden). Bitte die ZIP-Datei von Hand öffnen.');
}
if (eintraege) {
	const verboten = eintraege.filter((e) =>
		AUSSCHLIESSEN.some((a) => e === a || e.startsWith(`${a}/`) || e.startsWith('.env.'))
	);
	const verbotenOhneBeispiel = verboten.filter((e) => e !== '.env.example');
	const fehlend = PFLICHT.filter((p) => !eintraege.some((e) => e === p || e.startsWith(p)));
	if (verbotenOhneBeispiel.length || fehlend.length) {
		if (verbotenOhneBeispiel.length)
			console.error(`Darf nicht im ZIP sein: ${verbotenOhneBeispiel.join(', ')}`);
		if (fehlend.length) console.error(`Fehlt im ZIP: ${fehlend.join(', ')}`);
		process.exit(1);
	}
	console.log(
		`Geprüft: ${eintraege.length} Einträge, ohne .env, node_modules, Build und Testberichte.`
	);
}

const kb = Math.round(statSync(datei).size / 1024);
console.log(`ZIP erstellt: ${datei} (${kb} KB, Stand ${ref} = ${sha})`);
