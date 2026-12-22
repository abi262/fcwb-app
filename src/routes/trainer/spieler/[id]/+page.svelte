<script>
	import { page } from '$app/state';
	import AppHeader from '#lib/components/AppHeader.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import TrainerEinheit from '#lib/components/TrainerEinheit.svelte';
	import { sperreBeimSenden } from '#lib/formular.js';
	import {
		FOKUS_LABEL,
		KATEGORIE_LABEL,
		NIVEAU_LABEL,
		ORT_KURZ,
		positionText
	} from '#lib/planung.js';
	import { WOCHENTAG_LANG } from '#lib/status.js';

	let { data, form } = $props();

	let profil = $derived(data.spieler.profil);
	let fehler = $derived(form?.fehler ?? {});
	let werte = $derived(
		form?.werte ?? { vorlageId: data.vorschlagId ?? '', start: data.startOptionen[0].wert }
	);
	let entfernenFragen = $derived(page.url.searchParams.get('entfernen') === '1');
	const datum = (iso) => iso.split('-').reverse().join('.');
</script>

<svelte:head>
	<title>Trainingsplan {data.spieler.name} · FCWB Rückrunde</title>
</svelte:head>

<AppHeader
	titel={data.spieler.name}
	untertitel="Trainingsplan"
	zurueckHref="/trainer?bereich=mannschaft"
	zurueckText="Zum Trainer-Bereich"
/>

<main class="inhalt">
	{#if data.meldung}
		<Meldung text={data.meldung} schliessenHref={`/trainer/spieler/${data.spieler._id}`} />
	{/if}
	{#if fehler.allgemein}
		<Meldung typ="fehler" text={fehler.allgemein} />
	{/if}

	<section class="karte" aria-labelledby="profil-titel">
		<h2 id="profil-titel">Profil</h2>
		{#if profil}
			<dl class="profil">
				<dt>Position</dt>
				<dd>{positionText(profil)}</dd>
				<dt>Trainingsort</dt>
				<dd>{profil.orte.map((o) => ORT_KURZ[o]).join(', ')}</dd>
				<dt>Niveau</dt>
				<dd>{NIVEAU_LABEL[profil.niveau]}</dd>
				<dt>Fokus</dt>
				<dd>{FOKUS_LABEL[profil.fokus]}</dd>
			</dl>
		{:else}
			<p class="ohne-abstand leise">
				Noch kein Profil. {data.spieler.name} füllt es beim ersten Öffnen der App aus; danach kannst du
				einen Plan wählen.
			</p>
		{/if}
	</section>

	{#if profil && !data.vorlageName}
		<form
			method="POST"
			action="?/planZuweisen"
			novalidate
			class="formular"
			{@attach sperreBeimSenden()}
		>
			<fieldset class="feld" class:ungueltig={fehler.vorlageId}>
				<legend>Welcher Plan passt? <span class="pflicht">*</span></legend>
				<div
					class="optionen"
					role="radiogroup"
					aria-label="Welcher Plan passt?"
					aria-invalid={fehler.vorlageId ? 'true' : undefined}
					aria-describedby={fehler.vorlageId ? 'vorlage-fehler' : undefined}
				>
					{#each data.vorlagen as v (v.id)}
						<label class="option">
							<input
								type="radio"
								name="vorlageId"
								value={v.id}
								checked={werte.vorlageId === v.id}
							/>
							<span>
								<strong>{v.name}</strong>
								{#if v.id === data.vorschlagId}
									<span class="vorschlag">Vorschlag zum Fokus «{FOKUS_LABEL[profil.fokus]}»</span>
								{/if}
								<span class="leise beschreibung">{v.beschreibung}</span>
							</span>
						</label>
					{/each}
				</div>
				{#if fehler.vorlageId}<p class="fehler" id="vorlage-fehler">{fehler.vorlageId}</p>{/if}
			</fieldset>

			<fieldset class="feld" class:ungueltig={fehler.start}>
				<legend>Ab wann? <span class="pflicht">*</span></legend>
				<div
					class="optionen"
					role="radiogroup"
					aria-label="Ab wann?"
					aria-invalid={fehler.start ? 'true' : undefined}
					aria-describedby={fehler.start ? 'start-fehler' : undefined}
				>
					{#each data.startOptionen as o (o.wert)}
						<label class="option">
							<input type="radio" name="start" value={o.wert} checked={werte.start === o.wert} />
							{o.text} (Montag, {datum(o.wert)})
						</label>
					{/each}
				</div>
				{#if fehler.start}<p class="fehler" id="start-fehler">{fehler.start}</p>{/if}
			</fieldset>

			<p class="leise ohne-abstand">
				Die App wählt passende Übungen nach Position, Trainingsort und Niveau. Einzelne Übungen
				kannst du danach austauschen.
			</p>
			<button type="submit" class="btn btn-primaer">Plan zuweisen</button>
		</form>
	{/if}

	{#if data.vorlageName}
		<section class="karte plan-kopf" aria-labelledby="plan-titel">
			<h2 id="plan-titel">{data.vorlageName}</h2>
			<p class="ohne-abstand">
				{#if data.plan?.phase}
					Diese Woche: Woche {data.plan.nr} von {data.plan.wochen} · {data.plan.phase}
				{:else if data.aktuelleNr < 1}
					Der Plan startet am {datum(data.wochen[0].montag)}.
				{:else}
					Der Plan ist abgeschlossen.
				{/if}
			</p>
		</section>

		<section aria-labelledby="diese-woche-titel">
			<h2 id="diese-woche-titel">Diese Woche</h2>
			{#if data.einheiten.length === 0}
				<p class="leise">In dieser Woche sind keine Einheiten geplant.</p>
			{:else}
				<ul class="liste">
					{#each data.einheiten as einheit (einheit._id)}
						<TrainerEinheit {einheit} />
					{/each}
				</ul>
			{/if}
		</section>

		<section aria-labelledby="wochen-titel">
			<h2 id="wochen-titel">Alle Wochen</h2>
			<div class="wochen">
				{#each data.wochen as w (w.nr)}
					<details id={`woche-${w.nr}`} open={w.nr === data.aktuelleNr}>
						<summary>
							Woche {w.nr} · {w.slots[0]?.phase ?? ''}
							<span class="leise">ab {datum(w.montag)}</span>
							{#if w.nr === data.aktuelleNr}<span class="aktuell">aktuell</span>{/if}
						</summary>
						<ul class="slots">
							{#each w.slots as s (s.slot)}
								<li class:leer={!s.name}>
									<strong>{WOCHENTAG_LANG[s.wochentag]}:</strong>
									{#if s.name}
										{s.name} · {s.dauer} Min.{#if s.extra}<span class="leise zusatz">
												(ergänzt)
											</span>{/if}{#if s.freiwillig}<span class="leise zusatz">
												(freiwillig)
											</span>{/if}
									{:else}
										Keine passende Übung für «{KATEGORIE_LABEL[s.kategorie]}». Bitte von Hand
										wählen.
									{/if}
								</li>
							{/each}
						</ul>
						<a class="anpassen" href={`/trainer/spieler/${data.spieler._id}/woche/${w.nr}`}>
							Woche {w.nr} anpassen
						</a>
					</details>
				{/each}
			</div>
		</section>

		{#if entfernenFragen}
			<section class="karte bestaetigung" aria-labelledby="entfernen-titel">
				<h2 id="entfernen-titel">Plan wirklich entfernen?</h2>
				<p class="ohne-abstand">
					Deine Anpassungen gehen verloren. Erledigte Einheiten bleiben gespeichert.
				</p>
				<form method="POST" action="?/planEntfernen" {@attach sperreBeimSenden()}>
					<button type="submit" class="btn btn-gefahr">Ja, Plan entfernen</button>
				</form>
				<a class="btn btn-sekundaer" href={`/trainer/spieler/${data.spieler._id}`}>Abbrechen</a>
			</section>
		{:else}
			<a class="entfernen" href={`/trainer/spieler/${data.spieler._id}?entfernen=1`}>
				Anderen Plan wählen (aktuellen Plan entfernen)
			</a>
		{/if}
	{/if}
</main>

<style>
	h2 {
		margin-top: 0;
	}
	.ohne-abstand {
		margin: 0;
	}
	.profil {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: 0.25rem 1rem;
		margin: 0;
	}
	.profil dt {
		color: var(--text-leise);
	}
	.profil dd {
		margin: 0;
		font-weight: 600;
	}
	.formular {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}
	fieldset {
		border: none;
		padding: 0;
		margin: 0;
	}
	legend {
		padding: 0;
		margin-bottom: 0.3rem;
		font-weight: 600;
	}
	.feld {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
	}
	.optionen {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}
	.option {
		display: flex;
		align-items: flex-start;
		gap: 0.6rem;
		min-height: 48px;
		padding: 0.6rem 0.75rem;
		background: var(--weiss);
		border: 1px solid var(--rand);
		border-radius: 8px;
		cursor: pointer;
	}
	.option:has(input:checked) {
		border: 2px solid var(--blau);
		background: var(--blau-hell);
	}
	.option input {
		width: 1.2rem;
		height: 1.2rem;
		margin: 0.15rem 0 0;
		flex-shrink: 0;
		accent-color: var(--blau);
	}
	.option > span {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
	}
	.ungueltig .option {
		border-color: var(--rot);
	}
	.vorschlag {
		align-self: flex-start;
		padding: 0.1rem 0.5rem;
		background: var(--blau-hell);
		border: 1px solid var(--kante);
		border-radius: 999px;
		font-size: 0.8rem;
		font-weight: 600;
	}
	.beschreibung {
		font-size: 0.9rem;
	}
	.pflicht,
	.fehler {
		color: var(--rot);
	}
	.fehler {
		margin: 0;
		font-size: 0.9rem;
	}
	.plan-kopf {
		border-left: 5px solid var(--blau);
	}
	.liste,
	.slots {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
	}
	.wochen {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}
	details {
		background: var(--weiss);
		border: 1px solid var(--rand);
		border-radius: var(--radius);
		padding: 0 1rem;
	}
	summary {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.25rem 0.5rem;
		min-height: 48px;
		font-weight: 700;
		cursor: pointer;
	}
	.aktuell {
		padding: 0.05rem 0.5rem;
		background: var(--blau-hell);
		border: 1px solid var(--kante);
		border-radius: 999px;
		font-size: 0.8rem;
	}
	.slots {
		gap: 0.35rem;
		padding-bottom: 0.25rem;
	}
	.leer {
		color: var(--rot);
	}
	.anpassen,
	.entfernen {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		font-weight: 600;
	}
	.bestaetigung {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
		border-left: 5px solid var(--rot);
	}
	.bestaetigung form {
		margin: 0;
	}
	.btn-gefahr {
		width: 100%;
		background: var(--rot-knopf);
		border-color: var(--rot);
		color: var(--auf-farbe);
	}
</style>
