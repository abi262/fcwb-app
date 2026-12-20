<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import Wochenstand from '#lib/components/Wochenstand.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import TrainerEinheit from '#lib/components/TrainerEinheit.svelte';
	import { zaehltAlsErledigt } from '#lib/status.js';
	import { POSITION_LABEL } from '#lib/planung.js';
	import { sperreBeimSenden } from '#lib/formular.js';

	let { data, form } = $props();

	let anzahlErledigt = $derived(data.einheiten.filter((e) => zaehltAlsErledigt(e.status)).length);
</script>

<svelte:head>
	<title>Trainer-Bereich · FCWB Rückrunde</title>
</svelte:head>

<AppHeader
	titel="Trainer-Bereich"
	untertitel={`Einheiten für ${data.spieler.name}`}
	zurueckHref="/"
	zurueckText="Zur Wochenübersicht"
/>

<main class="inhalt">
	<p class="leise hinweis-prototyp">
		Mit Trainer-Code angemeldet. Hier wählt der Trainer Trainingspläne für die Spieler und erfasst,
		bearbeitet und löscht einzelne Einheiten.
		<a href="/trainer/anmelden">Abmelden</a>
	</p>

	{#if data.meldung}
		<Meldung text={data.meldung.text} schliessenHref="/trainer" />
	{/if}
	{#if form?.fehler}
		<Meldung typ="fehler" text={form.fehler} />
	{/if}

	{#if data.zuruecksetzenBestaetigen}
		<!-- Confirmation step: the reset cannot be undone (same pattern as deleting a unit) -->
		<section class="karte gefahr-bestaetigen" aria-labelledby="reset-titel">
			<h2 id="reset-titel">Testdaten wirklich zurücksetzen?</h2>
			<p>
				Alle Einträge aller Spieler gehen verloren: Status, andere Aktivitäten, Feedback, Profile
				und Trainingspläne. Danach ist alles wieder wie am Anfang des Tests.
			</p>
			<div class="aktionen">
				<form
					method="POST"
					action="?/zuruecksetzen"
					{@attach sperreBeimSenden('Wird zurückgesetzt …')}
				>
					<button type="submit" class="btn btn-gefahr">Ja, zurücksetzen</button>
				</form>
				<a class="btn btn-sekundaer" href="/trainer">Abbrechen</a>
			</div>
		</section>
	{/if}

	<!-- Team weeks: draft, preview, release (README 4.1.9) -->
	<a class="btn btn-primaer" href="/trainer/woche">Teamwochen planen und freigeben</a>
	<!-- Exercise clips: released one by one (README 4.1.7) -->
	<a class="btn btn-sekundaer" href="/trainer/videos">Übungsvideos prüfen und freigeben</a>

	<!-- Training plans per player (README 4.1.2) -->
	<section aria-labelledby="spieler-titel">
		<h2 id="spieler-titel">Spieler und Trainingspläne</h2>
		<ul class="liste">
			{#each data.uebersicht as s (s._id)}
				<li>
					<a class="karte spieler-zeile" href={`/trainer/spieler/${s._id}`}>
						<span class="titel">{s.name}</span>
						<span class="leise">
							{s.position ? POSITION_LABEL[s.position] : 'Profil fehlt noch'}
						</span>
						<span class="plan" class:ohne-plan={!s.plan}>
							{#if s.plan}
								{s.plan.name} · Woche {s.plan.nr} von {s.plan.wochen}
							{:else}
								Kein Trainingsplan
							{/if}
						</span>
						<span class="leise">{s.erledigt} von {s.total} Einheiten erledigt</span>
					</a>
					<!-- Paket 08: progress of the last 4 weeks; private notes stay private -->
					<table class="verlauf-tabelle">
						<caption class="sr-only">Verlauf {s.name}, letzte 4 Wochen</caption>
						<thead>
							<tr>
								<th scope="col">Woche</th>
								<th scope="col">Status</th>
								<th scope="col">Einh.</th>
								<th scope="col">Min.</th>
							</tr>
						</thead>
						<tbody>
							{#each s.wochen as w (w.nr)}
								<tr class:aktuell={w.aktuell}>
									<th scope="row">W{w.nr}</th>
									<td>{w.status}</td>
									<td>{w.einheiten}</td>
									<td>{w.minuten}</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</li>
			{/each}
		</ul>
	</section>

	<section aria-labelledby="liste-titel" class="einzeln">
		<h2 id="liste-titel">Alle Einheiten dieser Woche</h2>
		<p class="leise ohne-abstand">Einzeln geplant für {data.spieler.name}.</p>
		<a class="btn btn-primaer" href="/trainer/neu">+ Neue Einheit erfassen</a>

		<Wochenstand erledigt={anzahlErledigt} total={data.einheiten.length} />

		{#if data.einheiten.length === 0}
			<p class="leise">
				Noch keine Einheiten erfasst. Lege mit «+ Neue Einheit erfassen» die erste Einheit an.
			</p>
		{:else}
			<ul class="liste">
				{#each data.einheiten as einheit (einheit._id)}
					<TrainerEinheit
						{einheit}
						bearbeitenHref={einheit.herkunft === 'plan'
							? null
							: `/trainer/${einheit._id}/bearbeiten`}
					/>
				{/each}
			</ul>
		{/if}
	</section>

	<!-- Prototype only: for the usability test, so every person starts with the same data -->
	<section class="reset-bereich" aria-labelledby="reset-bereich-titel">
		<h2 id="reset-bereich-titel">Prototyp: Testdaten</h2>
		<p class="leise ohne-abstand">
			Vor jeder Testperson: stellt die Beispieldaten wieder her, für alle Spieler.
		</p>
		<a class="btn btn-gefahr-sekundaer" href="/trainer?zuruecksetzen=1">Testdaten zurücksetzen …</a>
	</section>
</main>

<style>
	.hinweis-prototyp,
	.ohne-abstand {
		margin: 0;
	}
	.liste {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
	}
	.einzeln {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}
	.einzeln h2 {
		margin: 0;
	}
	.spieler-zeile {
		display: flex;
		flex-direction: column;
		gap: 0.1rem;
		padding: 0.75rem 1rem;
		color: var(--text);
		text-decoration: none;
		min-height: 48px;
	}
	.spieler-zeile:hover .titel {
		text-decoration: underline;
	}
	.titel {
		font-weight: 700;
		color: var(--akzent-text);
	}
	.plan {
		font-weight: 600;
	}
	.verlauf-tabelle {
		width: 100%;
		margin-top: 0.35rem;
		border-collapse: collapse;
		font-size: var(--schrift-klein);
		font-variant-numeric: tabular-nums;
	}
	.verlauf-tabelle th,
	.verlauf-tabelle td {
		padding: 0.3rem 0.4rem;
		border-bottom: 1px solid var(--rand-leicht);
		text-align: left;
	}
	.verlauf-tabelle thead th {
		color: var(--text-leise);
		font-weight: 600;
	}
	.verlauf-tabelle tr.aktuell {
		background: var(--blau-hell);
	}
	.ohne-plan {
		color: var(--text-leise);
	}
	.gefahr-bestaetigen {
		border: 2px solid var(--rot);
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}
	.gefahr-bestaetigen h2,
	.gefahr-bestaetigen p {
		margin: 0;
	}
	.reset-bereich {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
		margin-top: 1rem;
		padding-top: 1rem;
		border-top: 1px solid var(--rand);
	}
	.reset-bereich h2 {
		margin: 0;
	}
	.btn-gefahr {
		background: var(--rot-knopf);
		border-color: var(--rot);
		color: var(--auf-farbe);
	}
	.btn-gefahr-sekundaer {
		background: var(--weiss);
		border-color: var(--rot);
		color: var(--rot);
	}
</style>
