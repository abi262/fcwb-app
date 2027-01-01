<script>
	// Paket 22 (TR2: explain exercises visually): glute bridge in three drawings with text. Drawn figure, no
	// person; it needs no video file, so it also works in the preview. The posture still has to be checked
	// by the trainer, and the page says so.
	const SCHRITTE = [
		{
			hoch: false,
			titel: 'Hinlegen',
			text: 'Rückenlage, Knie gebeugt, Füsse flach am Boden.',
			bild: 'Seitenansicht: Rückenlage, Hüfte am Boden, Knie gebeugt, Füsse aufgestellt.'
		},
		{
			hoch: true,
			titel: 'Hüfte heben',
			text: 'Schulter, Hüfte und Knie bilden eine Linie. Oben 2 Sekunden halten.',
			bild: 'Seitenansicht: Hüfte oben, Schulter, Hüfte und Knie auf einer Linie, Schultern am Boden.'
		},
		{
			hoch: false,
			ab: true,
			titel: 'Ruhig absenken',
			text: 'Langsam zurück zum Boden. Die Füsse bleiben stehen.',
			bild: 'Seitenansicht: Hüfte sinkt zurück zum Boden, Füsse bleiben aufgestellt.'
		}
	];
</script>

<ol class="folge">
	{#each SCHRITTE as s, i (i)}
		<li>
			<svg viewBox="0 0 240 124" role="img" aria-label={s.bild}>
				<path class="matte" d="M12 112h216" />
				{#if s.hoch}
					<path class="linie" d="M48 89 200 23" />
					<path class="hinten" d="M58 104h62" />
					<path class="rumpf" d="M60 97 138 65" />
					<path class="hose" d="M138 65 182 46" />
					<path class="bein" d="M184 45 195 100" />
					<path class="pfeil" d="M138 104V86M129 94l9-9 9 9" />
				{:else}
					<path class="hinten" d="M58 104h62" />
					<path class="rumpf" d="M60 97h78" />
					<path class="hose" d="M138 97 163 55" />
					<path class="bein" d="M164 54 195 100" />
					{#if s.ab}<path class="pfeil" d="M112 48v22M103 62l9 9 9-9" />{/if}
				{/if}
				<circle class="kopf" cx="38" cy="95" r="12" />
				<path class="haar" d="M27 90a12 12 0 0 1 14-7M26 97a12 12 0 0 1 3-9" />
				<path class="schuh" d="M194 105h20" />
			</svg>
			<p><strong>{i + 1}. {s.titel}</strong><br />{s.text}</p>
		</li>
	{/each}
</ol>
<p class="leise pruefung">Zeichnung als Entwurf. Die Haltung prüft der Trainer noch.</p>

<style>
	.folge {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr));
		gap: 0.75rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	li {
		overflow: hidden;
		border: 1px solid var(--rand-leicht);
		border-radius: var(--radius);
		background: #0a1830;
	}
	svg {
		display: block;
		width: 100%;
		max-height: 9.5rem;
		background: linear-gradient(#0d2347, #081429);
	}
	li p {
		margin: 0;
		padding: 0.55rem 0.75rem 0.7rem;
	}
	path {
		fill: none;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.matte {
		stroke: #3a6da6;
		stroke-width: 6;
	}
	.hinten {
		stroke: #c98f68;
		stroke-width: 7;
	}
	.rumpf {
		stroke: #2366ff;
		stroke-width: 21;
	}
	.hose {
		stroke: #dfe9fb;
		stroke-width: 17;
	}
	.bein {
		stroke: #e2a97f;
		stroke-width: 12;
	}
	.schuh {
		stroke: #6bebff;
		stroke-width: 9;
	}
	.kopf {
		fill: #e2a97f;
	}
	.haar {
		stroke: #1b2440;
		stroke-width: 7;
	}
	.pfeil {
		stroke: var(--eis);
		stroke-width: 4;
	}
	.linie {
		stroke: var(--eis);
		stroke-width: 2;
		stroke-dasharray: 5 6;
	}
	.pruefung {
		margin: 0.6rem 0 0;
	}
</style>
