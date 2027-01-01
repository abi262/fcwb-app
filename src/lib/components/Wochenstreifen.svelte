<script>
	// ARDOR XI (A3): compact week, seven days with the kind of day (own training, team training, game,
	// pause, free). The text of each day says the same as its colour and icon. The progress text counts
	// compulsory units only and is hidden when there are none (never «0 von 0», finding 08.6).
	// Paket 23: every day is a button that shows its entries below. Only a preview: today, the plan, points
	// and status never change. Today (aria-current) and the chosen day (aria-pressed) are marked differently.
	import Icon from '#lib/components/Icon.svelte';
	import { datumKurz } from '#lib/spielplan.js';
	import { STATUS_LABEL, WOCHENTAG_LANG } from '#lib/status.js';

	// pfad/titel/legende: the same strip on «Training» (Paket 29)
	let {
		tage,
		details = [],
		start = null,
		stand = null,
		pfad = '/',
		titel = 'Deine Woche',
		legende = false
	} = $props();

	let gewaehlt = $derived(start);
	let d = $derived(details.find((x) => x.tag === gewaehlt) ?? null);
	const PFLICHT = (e) => (e.freiwillig ? 'Freiwillig' : 'Pflicht');

	const ART = {
		training: { text: 'Training', kurz: 'Einzel', icon: 'training' },
		team: { text: 'Team', icon: 'team' },
		spiel: { text: 'Spiel', icon: 'spiel' },
		pause: { text: 'Pause', icon: 'pause' },
		frei: { text: 'Frei', icon: 'ruhe' }
	};

	// closing the details removes the pressed button: the focus goes back to the day it belongs to
	let formular;
	function schliessen() {
		const tag = gewaehlt;
		gewaehlt = null;
		formular?.querySelector(`button[value="${tag}"]`)?.focus();
	}

	const zustand = (t) => (t.erledigt ? ', erledigt' : t.ausgelassen ? ', ausgelassen' : '');
</script>

<section class="streifen" aria-labelledby="streifen-titel">
	<div class="kopf">
		<h2 id="streifen-titel" class="label-klein">{titel}</h2>
		{#if stand?.text}<p class="stand">{stand.text}</p>{/if}
	</div>
	<!-- GET form: without JavaScript the server shows the chosen day -->
	<form method="GET" action={pfad} bind:this={formular}>
		<ol class="tage">
			{#each tage as t (t.tag)}
				<li>
					<button
						type="submit"
						name="tag"
						value={t.tag}
						class="tag {t.art}"
						class:heute={t.heute}
						class:erledigt={t.erledigt}
						class:gewaehlt={gewaehlt === t.tag}
						aria-current={t.heute ? 'date' : undefined}
						aria-pressed={gewaehlt === t.tag}
						aria-controls="tag-details"
						onclick={(e) => {
							e.preventDefault();
							gewaehlt = gewaehlt === t.tag ? null : t.tag;
						}}
					>
						<span class="sr-only">
							{WOCHENTAG_LANG[t.tag]}{t.heute ? ', heute' : ''}: {ART[t.art].text}{zustand(t)}
						</span>
						<span class="kurz" aria-hidden="true">{t.tag}</span>
						<span class="icon" aria-hidden="true">
							<Icon name={t.erledigt ? 'haken' : ART[t.art].icon} groesse={16} />
						</span>
						<span class="art" aria-hidden="true">{ART[t.art].kurz ?? ART[t.art].text}</span>
					</button>
				</li>
			{/each}
		</ol>
	</form>
	{#if legende}
		<ul class="legende" aria-label="Legende">
			<li class="gruen"><Icon name="haken" groesse={14} /> erledigt</li>
			<li><Icon name="training" groesse={14} /> offen</li>
			<li class="grau"><Icon name="ruhe" groesse={14} /> frei</li>
		</ul>
	{/if}
	<div id="tag-details" aria-live="polite">
		{#if d}
			<div class="details">
				<h3>
					{d.bezug ? `${d.bezug} · ` : ''}{d.name}, {datumKurz(d.datum)}
					{#if d.zeit === 'vorschau'}<span class="chip">Vorschau</span>{/if}
				</h3>
				{#if d.pause}
					<p>Pausenwoche. Du musst nichts nachholen, deine Serie bleibt geschützt.</p>
				{/if}
				{#if d.erholung}
					<p>Am Tag danach ist Spiel: Erholung hat Vorrang.</p>
				{/if}
				{#if d.frei}
					<p>Kein Termin und keine Einheit eingetragen. Erholung zählt auch.</p>
				{/if}
				{#if d.eintraege.length > 0}
					<ul>
						{#each d.eintraege as e, i (i)}
							<li class="eintrag">
								<p class="titel"><strong>{e.titel}</strong></p>
								{#if e.art === 'einheit'}
									<p>{PFLICHT(e)} · {e.dauer} Min. · {e.ort} · {STATUS_LABEL[e.status]}</p>
									{#if e.schwerpunkt}<p class="leise">Ziel: {e.schwerpunkt}</p>{/if}
									{#if e.schritte}<p class="leise">{e.schritte} Schritte in der Anleitung</p>{/if}
								{:else if e.art === 'team'}
									<p>{e.zeit} Uhr · {e.dauer} Min.</p>
									<p class="leise">
										{e.schwerpunkt
											? `Schwerpunkt: ${e.schwerpunkt}`
											: 'Der Schwerpunkt ist noch nicht freigegeben.'}
									</p>
								{:else}
									<p>{e.zeit} Uhr · {e.ort}</p>
									<p class="leise">
										{e.aufgeboten === null
											? 'Das Aufgebot ist noch offen.'
											: e.aufgeboten
												? 'Du bist aufgeboten.'
												: 'Du bist nicht im Aufgebot.'}
									</p>
								{/if}
								<a href={e.href}>
									{e.art === 'einheit'
										? 'Einheit ansehen'
										: e.art === 'team'
											? 'Zum Team'
											: 'Zum Spieltag'}<span class="sr-only">: {e.titel}</span>
								</a>
							</li>
						{/each}
					</ul>
				{/if}
				<button type="button" class="btn-link" onclick={schliessen}>
					{d.heute ? 'Schliessen' : 'Zurück zu heute'}
				</button>
			</div>
		{:else}
			<p class="tipp">Tippe auf einen Tag, um mehr zu sehen.</p>
		{/if}
	</div>
</section>

<style>
	.streifen {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}
	.kopf {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.25rem 0.75rem;
	}
	.kopf h2 {
		margin: 0;
		font: inherit;
		font-size: 0.72rem;
		font-weight: 800;
		font-style: normal;
	}
	.stand {
		margin: 0;
		font-size: 0.85rem;
		color: var(--text-leise);
	}
	.tage {
		display: grid;
		grid-template-columns: repeat(7, minmax(0, 1fr));
		gap: 0.25rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.tag {
		width: 100%;
		min-height: 56px;
		font-family: inherit;
		cursor: pointer;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.1rem;
		min-width: 0;
		padding: 0.3rem 0.1rem;
		border: 1px solid var(--rand-leicht);
		border-radius: var(--radius-klein);
		background: var(--flaeche-tief);
		color: var(--text-leise);
		font-size: 0.68rem;
	}
	.legende {
		display: flex;
		flex-wrap: wrap;
		gap: 0.1rem 0.9rem;
		margin: 0;
		padding: 0;
		list-style: none;
		color: var(--text-leise);
		font-size: 0.8rem;
	}
	.legende li {
		display: inline-flex;
		align-items: center;
		gap: 0.25rem;
	}
	.legende :global(svg) {
		color: var(--akzent-text);
	}
	.legende .gruen :global(svg) {
		color: var(--gruen);
	}
	.legende .grau :global(svg) {
		color: var(--text-leise);
	}
	.frei {
		border-style: dashed;
		background: transparent;
	}
	.kurz {
		font-weight: 800;
		color: var(--text);
	}
	.art {
		max-width: 100%;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.training .icon,
	.team .icon {
		color: var(--akzent-text);
	}
	.spiel {
		border-color: var(--kante);
	}
	.spiel .icon {
		color: var(--eis);
	}
	.erledigt {
		border-color: var(--gruen);
	}
	.erledigt .icon {
		color: var(--gruen);
	}
	.heute {
		border-width: 2px;
		border-color: var(--eis);
		background: var(--blau-hell);
	}
	/* chosen day: white frame and a pointer to the details, also visible without colour */
	.gewaehlt {
		position: relative;
		outline: 2px solid var(--text);
		outline-offset: 1px;
	}
	.gewaehlt::after {
		content: '';
		position: absolute;
		bottom: -10px;
		border: 5px solid transparent;
		border-top-color: var(--text);
	}
	.tipp {
		margin: 0;
		color: var(--text-leise);
		font-size: 0.85rem;
	}
	.details {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		margin-top: 0.5rem;
		padding: 0.8rem;
		border: 1px solid var(--kante);
		border-radius: var(--radius);
		background: var(--flaeche-tief);
	}
	.details p,
	.details h3 {
		margin: 0;
	}
	.details ul {
		display: flex;
		flex-direction: column;
		gap: 0.7rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.eintrag {
		padding-left: 0.7rem;
		border-left: 3px solid var(--eis);
	}
	.eintrag a,
	.btn-link {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
	}
	.btn-link {
		align-self: flex-start;
		padding: 0;
		border: 0;
		background: none;
		color: var(--akzent-text);
		font: inherit;
		text-decoration: underline;
		cursor: pointer;
	}
</style>
