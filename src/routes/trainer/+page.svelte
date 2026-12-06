<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import Wochenstand from '#lib/components/Wochenstand.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import TrainerEinheit from '#lib/components/TrainerEinheit.svelte';
	import { zaehltAlsErledigt } from '#lib/status.js';
	import { POSITION_LABEL } from '#lib/planung.js';

	let { data } = $props();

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
		Prototyp: ohne Login. Hier wählt der Trainer Trainingspläne für die Spieler und erfasst,
		bearbeitet und löscht einzelne Einheiten.
	</p>

	{#if data.meldung}
		<Meldung text={data.meldung.text} schliessenHref="/trainer" />
	{/if}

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
		color: var(--blau-dunkel);
	}
	.plan {
		font-weight: 600;
	}
	.ohne-plan {
		color: var(--text-leise);
	}
</style>
