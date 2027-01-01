<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import EinsatzFormular from '#lib/components/EinsatzFormular.svelte';
	import { sperreBeimSenden } from '#lib/formular.js';
	import { datumKurz } from '#lib/spielplan.js';

	let { data, form } = $props();
</script>

<svelte:head>
	<title>Einsätze · Trainer-Bereich · FCWB Rückrunde</title>
</svelte:head>

{#if data.meldung}
	<Meldung oben typ="erfolg" text={data.meldung} schliessenHref="/trainer/einsaetze" />
{/if}
{#if form?.konflikt}
	<Meldung oben typ="fehler" text={form.konflikt} />
{/if}

<AppHeader
	titel="Ämtli und Einsätze"
	untertitel="Trainingsämtli, Helfer, Anlässe, Fahrten"
	zurueckHref="/trainer?bereich=organisation"
	zurueckText="Zur Organisation"
/>

<main class="inhalt">
	<p class="leise ohne-abstand">
		Frag Spieler direkt an oder warte auf freiwillige Zusagen unter «Team». Eine Anfrage reserviert
		den Platz, zählt aber erst als besetzt, wenn die Person zusagt. Die App verschickt keine
		Nachricht.
	</p>

	{#if data.einsaetze.length === 0}
		<p class="karte ohne-abstand">Noch keine Einsätze erfasst.</p>
	{:else}
		<ul class="liste">
			{#each data.einsaetze as e (e._id)}
				<li class="karte einsatz" class:vorbei={e.vorbei}>
					<p class="label-klein">
						{data.arten[e.art]} · {datumKurz(e.datum)}{e.inTagen ? ` (${e.inTagen})` : ''} · {e.von}–{e.bis}
					</p>
					<h2>{e.titel}</h2>
					{#if e.ort}<p class="ohne-abstand">Treffpunkt: {e.ort}</p>{/if}
					{#if e.hinweis}<p class="leise ohne-abstand">{e.hinweis}</p>{/if}
					<p class="plaetze" class:voll={e.zusagen.length >= e.plaetze}>
						<strong>{e.zusagen.length} von {e.plaetze}</strong> Plätzen besetzt
						{#if e.anfragen.some((a) => a.offen)}· {e.anfragen.filter((a) => a.offen).length} angefragt{/if}
						{#if e.frei > 0}· {e.frei} frei{:else if e.zusagen.length >= e.plaetze}· voll{/if}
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
					{#if e.anfragen.length}
						<ul class="anfragen" aria-label="Anfragen">
							{#each e.anfragen as a (a.id)}
								<li>
									<span>{a.name}</span>
									<span class="marke" class:offen={a.offen}>
										{a.offen ? 'Angefragt' : 'Abgesagt'}
									</span>
									<form method="POST" action="?/anfrageEntfernen" {@attach sperreBeimSenden()}>
										<input type="hidden" name="id" value={e._id} />
										<input type="hidden" name="spieler" value={a.id} />
										<button class="textknopf" aria-label="Anfrage an {a.name} entfernen">
											Entfernen
										</button>
									</form>
								</li>
							{/each}
						</ul>
					{/if}
					{#if e.waehlbar.length}
						<form method="POST" action="?/anfragen" class="anfrage" {@attach sperreBeimSenden()}>
							<input type="hidden" name="id" value={e._id} />
							<label for="anfrage-{e._id}">
								{e.anfragen.some((a) => !a.offen) ? 'Ersatz anfragen' : 'Spieler anfragen'}
							</label>
							<select id="anfrage-{e._id}" name="spieler" required>
								<option value="">Bitte wählen</option>
								{#each e.waehlbar as s (s.id)}
									<option value={s.id} disabled={Boolean(s.konflikt)}>
										{s.name}{s.konflikt ? ` – besetzt: ${s.konflikt}` : ''}
									</option>
								{/each}
							</select>
							<button class="btn btn-sekundaer">Anfragen</button>
						</form>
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
			spieler={data.spieler}
			vorschlaege={data.vorschlaege}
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
	.anfragen {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.anfragen li {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.2rem 0.6rem;
	}
	.marke {
		padding: 0.05rem 0.55rem;
		border-radius: var(--radius-rund);
		background: var(--grau-status-hell);
		color: var(--grau-status);
		font-size: 0.8rem;
		font-weight: 700;
	}
	.marke.offen {
		background: #4a3608;
		color: #ffe39b;
	}
	.textknopf {
		min-height: 44px;
		padding: 0 0.3rem;
		border: 0;
		background: none;
		color: var(--akzent-text);
		font: inherit;
		text-decoration: underline;
		cursor: pointer;
	}
	.anfrage {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		gap: 0.3rem 0.5rem;
	}
	.anfrage label {
		grid-column: 1 / -1;
		font-weight: 700;
	}
	.anfrage select {
		min-width: 0;
		min-height: 48px;
		padding: 0.4rem 0.6rem;
		border: 1px solid var(--rand);
		border-radius: var(--radius);
		background: var(--flaeche-tief);
		color: var(--text);
		font: inherit;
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
