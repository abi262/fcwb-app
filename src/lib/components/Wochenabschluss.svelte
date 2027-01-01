<script>
	// Weekly quiz and review below the units (Paket 07, README 4.1.8). The links come after the
	// units and do not change their priority. Status always as text and colour; points sober,
	// without praise. A skipped unit is neutral: no status points, no deduction (decision 20.12.2026).
	import { PUNKTE } from '#lib/kabine.js';

	let { woche } = $props();
</script>

<section class="karte abschluss" aria-labelledby="abschluss-titel">
	<h2 id="abschluss-titel">Wochenabschluss&nbsp;· Saisonwoche {woche.nr}</h2>
	<p class="leise">
		Saisonpunkte diese Woche: <strong>{woche.punkte} von {woche.max}</strong>
	</p>
	<ul>
		<li>
			<span>Wochenstatus</span>
			<span class="status" class:fertig={woche.status}>
				{#if woche.status}
					Eingetragen
				{:else if woche.nurAusgelassen}
					Ausgelassen · keine Statuspunkte
				{:else}
					Noch kein Wochenstatus
				{/if}
			</span>
		</li>
		<li>
			<a href="/woche/quiz">Wochenquiz</a>
			<span class="status" class:fertig={woche.quiz}>{woche.quiz ? 'Abgegeben' : 'Offen'}</span>
		</li>
		<li>
			<a href="/woche/rueckblick">Wochenrückblick</a>
			<span class="status" class:fertig={woche.rueckblick}>
				{woche.rueckblick ? 'Gespeichert' : 'Offen'}
			</span>
		</li>
	</ul>
	<p class="leise">
		Quiz und Rückblick geben je {PUNKTE.quiz} Saisonpunkte. XP sammelst du mit Trainingsminuten.
	</p>
</section>

<style>
	.abschluss {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}
	h2,
	p {
		margin: 0;
	}
	ul {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
	}
	li {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		min-height: 48px;
		border-top: 1px solid var(--rand-leicht);
	}
	li a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		font-weight: 600;
	}
	.status {
		flex: none;
		padding: 0.1rem 0.6rem;
		border-radius: var(--radius-rund);
		border: 1px dashed var(--grau-status);
		color: var(--grau-status);
		font-size: var(--schrift-klein);
		font-weight: 600;
	}
	/* done: solid border and a tick, so it differs without colour too */
	.status.fertig {
		border-style: solid;
		border-color: var(--gruen);
		background: var(--gruen-hell);
		color: var(--gruen);
	}
	.status.fertig::before {
		content: '✓ ';
	}
</style>
