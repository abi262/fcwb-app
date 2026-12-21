<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import TrainerNavigation from '#lib/components/TrainerNavigation.svelte';
	import EinsatzFormular from '#lib/components/EinsatzFormular.svelte';
	import { sperreBeimSenden } from '#lib/formular.js';
	import { datumKurz } from '#lib/spielplan.js';

	let { data, form } = $props();
</script>

<svelte:head>
	<title>Einsätze · Trainer-Bereich · FCWB Rückrunde</title>
</svelte:head>

<AppHeader
	titel="Einsätze und Helfer"
	untertitel="Helfereinsätze, Anlässe, Material, Fahrgemeinschaften"
	zurueckHref="/trainer"
	zurueckText="Zur Übersicht"
/>

<main class="inhalt">
	<TrainerNavigation rolle={data.rolle} />

	{#if data.meldung}
		<Meldung typ="erfolg" text={data.meldung} schliessenHref="/trainer/einsaetze" />
	{/if}
	{#if form?.konflikt}
		<Meldung typ="fehler" text={form.konflikt} />
	{/if}

	<p class="leise ohne-abstand">
		Die Spieler sagen unter «Team» zu. Es zählen nur Zusagen; ein Platz wird nie doppelt vergeben,
		und wer zur gleichen Zeit schon einen Einsatz oder ein Spiel hat, kann nicht zusagen.
	</p>

	{#if data.einsaetze.length === 0}
		<p class="karte ohne-abstand">Noch keine Einsätze erfasst.</p>
	{:else}
		<ul class="liste">
			{#each data.einsaetze as e (e._id)}
				<li class="karte einsatz" class:vorbei={e.vorbei}>
					<p class="label-klein">
						{data.arten[e.art]} · {datumKurz(e.datum)} · {e.von}–{e.bis}
					</p>
					<h2>{e.titel}</h2>
					{#if e.ort}<p class="ohne-abstand">Treffpunkt: {e.ort}</p>{/if}
					{#if e.hinweis}<p class="leise ohne-abstand">{e.hinweis}</p>{/if}
					<p class="plaetze" class:voll={e.frei === 0}>
						<strong>{e.zusagen.length} von {e.plaetze}</strong> Plätzen besetzt
						{#if e.frei > 0}· {e.frei} frei{:else}· voll{/if}
					</p>
					{#if e.zusagen.length}
						<ul class="zusagen">
							{#each e.zusagen as z, i (i)}
								<li>
									{z.name}
									{#if z.konflikte.length}
										<span class="konflikt">⚠ Überschneidung: {z.konflikte.join(', ')}</span>
									{/if}
								</li>
							{/each}
						</ul>
					{/if}
					<p class="leise ohne-abstand">Erfasst von {e.erstelltVon}</p>

					{#if data.bearbeiten === e._id || form?.id === e._id}
						<EinsatzFormular
							arten={data.arten}
							werte={form?.id === e._id ? form.werte : e}
							fehler={form?.id === e._id ? form.fehler : {}}
							action="?/speichern"
							id={e._id}
							rev={e.rev}
							knopf="Änderungen speichern"
							praefix="einsatz-{e._id}"
						/>
					{:else if data.loeschen === e._id}
						<div class="bestaetigen">
							<p class="ohne-abstand">
								Einsatz «{e.titel}» wirklich löschen? Die Zusagen gehen verloren.
							</p>
							<form method="POST" action="?/loeschen" {@attach sperreBeimSenden()}>
								<input type="hidden" name="id" value={e._id} />
								<input type="hidden" name="rev" value={e.rev} />
								<button class="btn btn-gefahr">Ja, löschen</button>
							</form>
							<a class="btn btn-sekundaer" href="/trainer/einsaetze">Abbrechen</a>
						</div>
					{:else}
						<div class="aktionen">
							<a class="btn btn-sekundaer" href="?bearbeiten={e._id}">Bearbeiten</a>
							<a class="btn btn-sekundaer" href="?loeschen={e._id}">Löschen …</a>
						</div>
					{/if}
				</li>
			{/each}
		</ul>
	{/if}

	<section class="karte" aria-labelledby="einsatz-neu-ueberschrift">
		<h2 id="einsatz-neu-ueberschrift">Neuen Einsatz erfassen</h2>
		<EinsatzFormular
			arten={data.arten}
			werte={form?.neu ? form.werte : {}}
			fehler={form?.neu ? form.fehler : {}}
			action="?/erfassen"
			knopf="Einsatz erfassen"
			praefix="neu"
		/>
	</section>
</main>

<style>
	.ohne-abstand {
		margin: 0;
	}
	.liste {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.7rem;
	}
	.einsatz {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}
	.einsatz h2 {
		margin: 0;
	}
	.vorbei {
		opacity: 0.75;
	}
	.label-klein {
		margin: 0;
		font-size: var(--schrift-klein);
		color: var(--akzent-text);
		font-weight: 700;
	}
	.plaetze {
		margin: 0;
	}
	.plaetze.voll strong {
		color: var(--gruen);
	}
	.zusagen {
		margin: 0;
		padding-left: 1.1rem;
	}
	.konflikt {
		display: block;
		color: var(--gelb);
		font-size: var(--schrift-klein);
	}
	.aktionen,
	.bestaetigen {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		align-items: center;
	}
	.btn-gefahr {
		background: var(--rot-knopf);
		border-color: var(--rot);
		color: var(--auf-farbe);
	}
	section h2 {
		margin: 0 0 0.5rem;
	}
</style>
