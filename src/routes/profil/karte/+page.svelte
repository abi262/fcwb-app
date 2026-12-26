<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import CharakterFigur from '#lib/components/CharakterFigur.svelte';
	import FigurBild from '#lib/components/FigurBild.svelte';
	import { fokusAufFehler, sperreBeimSenden } from '#lib/formular.js';
	import { FIGUREN, SPIELERTYP, TYP_FRAGEN, ZEIT_OPTIONEN, figur } from '#lib/spielerkarte.js';

	let { data, form } = $props();

	let werte = $derived(form?.werte ?? data.werte);
	let fehler = $derived(form?.fehler ?? {});
	let anzahlFehler = $derived(Object.keys(fehler).length);
	let karte = $derived(data.karte);
	let meineFigur = $derived(karte ? figur(karte.figur) : null);
</script>

<svelte:head>
	<title>Meine Spielerkarte · FCWB Rückrunde</title>
</svelte:head>

{#if data.gespeichert}
	<Meldung oben text="Spielerkarte gespeichert." schliessenHref="/profil/karte" />
{/if}
{#if form?.allgemein}
	<Meldung oben typ="fehler" text={form.allgemein} />
{/if}

<AppHeader
	titel="Meine Spielerkarte"
	untertitel="Freiwillig · etwa 2 Minuten"
	zurueckHref="/profil"
	zurueckText="Zum Profil"
/>

<main class="inhalt">
	{#if karte && meineFigur}
		<section class="karte ergebnis" aria-labelledby="ergebnis-titel">
			<div class="portrait" aria-hidden="true">
				<CharakterFigur figur={data.figurId} ansicht="portrait" effekte={0} />
			</div>
			<div>
				<p class="label-klein">{meineFigur.name} · {meineFigur.tag}</p>
				<h2 id="ergebnis-titel">{data.name} · {SPIELERTYP[karte.typ].name}</h2>
				<p class="ohne-abstand">{SPIELERTYP[karte.typ].tipp}</p>
				<p class="leise ohne-abstand">
					Bis {karte.zeit} Min. pro Einheit ·
					{karte.siegel ? 'Besiegelt' : 'Ohne Siegel'}
				</p>
			</div>
		</section>
	{:else}
		<p class="ohne-abstand">
			Dein Profil steht schon. Hier ergänzt du freiwillig, wie viel Zeit du hast, welcher Typ du
			bist und welches Motiv zu dir passt. Deine Figur bleibt gleich. Am Plan ändert das nichts.
		</p>
		<!-- Decision W3 (Pakete 13–15): this type is the «Trainingsstil»; the character type comes from
		     «Das Erwachen». The saved answers stay as they are. -->
		<p class="leise ohne-abstand">
			Dieser Typ ist dein <strong>Trainingsstil</strong> für den Motivationstipp. Deinen
			Charaktertyp mit Aura und Titel zeigt dir <a href="/erwachen">das Erwachen</a>.
		</p>
	{/if}

	{#snippet auswahl(name, legende, optionen, hilfe = '')}
		<fieldset class="feld" class:ungueltig={fehler[name]}>
			<legend>{legende} <span class="pflicht">*</span></legend>
			{#if hilfe}<p class="leise ohne-abstand" id={`${name}-hilfe`}>{hilfe}</p>{/if}
			<div
				class="optionen"
				role="radiogroup"
				aria-label={legende}
				aria-invalid={fehler[name] ? 'true' : undefined}
				aria-describedby={fehler[name] ? `${name}-fehler` : hilfe ? `${name}-hilfe` : undefined}
			>
				{#each optionen as [wert, label] (wert)}
					<label class="option">
						<input type="radio" {name} value={wert} checked={werte[name] === wert} />
						{label}
					</label>
				{/each}
			</div>
			{#if fehler[name]}<p class="fehler" id={`${name}-fehler`}>{fehler[name]}</p>{/if}
		</fieldset>
	{/snippet}

	<!-- Default action of /profil/karte, without a query in the URL (finding G1) -->
	<form
		method="POST"
		action="/profil/karte"
		novalidate
		class="formular"
		{@attach fokusAufFehler(fehler, '[aria-invalid="true"] input, select[aria-invalid]')}
		{@attach sperreBeimSenden()}
	>
		{#if anzahlFehler}
			<p class="fehler-zusammenfassung" role="alert">
				Bitte prüfe die markierten Felder ({anzahlFehler}).
			</p>
		{/if}

		<section class="abschnitt" aria-labelledby="zeit-titel">
			<h2 id="zeit-titel">Zeit</h2>
			{@render auswahl(
				'zeit',
				'Wie viel Zeit hast du pro Einheit?',
				ZEIT_OPTIONEN.map((z) => [String(z), `${z} Min.`]),
				'Dienstag und Donnerstag sind Teamtrainings. Es geht um deine eigenen Einheiten.'
			)}
		</section>

		<section class="abschnitt" aria-labelledby="typ-titel">
			<h2 id="typ-titel">Spielertyp</h2>
			<p class="leise ohne-abstand">
				Vier kurze Fragen. Der Typ bestimmt nur deinen Motivationstipp, nicht deinen Plan.
			</p>
			{#each TYP_FRAGEN as f, i (f.name)}
				{@render auswahl(
					f.name,
					`${i + 1}/4 · ${f.frage}`,
					f.optionen.map((o, j) => [String(j), o])
				)}
			{/each}
			<div class="feld">
				<label for="typ">Typ selbst wählen <span class="leise">(optional)</span></label>
				<select
					id="typ"
					name="typ"
					value={werte.typ}
					aria-invalid={fehler.typ ? 'true' : undefined}
					aria-describedby={fehler.typ ? 'typ-fehler' : undefined}
				>
					<option value="">Aus meinen Antworten</option>
					{#each Object.entries(SPIELERTYP) as [id, t] (id)}
						<option value={id}>{t.name}</option>
					{/each}
				</select>
				{#if fehler.typ}<p class="fehler" id="typ-fehler">{fehler.typ}</p>{/if}
			</div>
		</section>

		<section class="abschnitt" aria-labelledby="figur-titel">
			<h2 id="figur-titel">Motiv</h2>
			<fieldset class="feld" class:ungueltig={fehler.figur}>
				<legend>Welches Motiv passt zu dir? <span class="pflicht">*</span></legend>
				<p class="leise ohne-abstand" id="figur-hilfe">
					Frei wählbar. Deine Position und deine Figur bleiben gleich.
				</p>
				<div
					class="figuren"
					role="radiogroup"
					aria-label="Figur"
					aria-invalid={fehler.figur ? 'true' : undefined}
					aria-describedby={fehler.figur ? 'figur-fehler' : 'figur-hilfe'}
				>
					{#each FIGUREN as f (f.id)}
						<label class="option figur-option">
							<input type="radio" name="figur" value={f.id} checked={werte.figur === f.id} />
							<FigurBild figur={f} />
							<span><strong>{f.name}</strong><br /><span class="leise">{f.tag}</span></span>
						</label>
					{/each}
				</div>
				{#if fehler.figur}<p class="fehler" id="figur-fehler">{fehler.figur}</p>{/if}
			</fieldset>
		</section>

		<section class="abschnitt siegel" aria-labelledby="siegel-titel">
			<h2 id="siegel-titel">Dein Wort zählt</h2>
			<p class="ohne-abstand">
				Ich arbeite an meinem Ziel. Ich melde ehrlich zurück, wie es läuft, und nehme mir Pausen,
				wenn ich sie brauche.
			</p>
			<p class="leise ohne-abstand">
				Freiwillig und symbolisch. Kein Fingerabdruck, kein Foto, keine Unterschrift.
			</p>
			<div class="aktionen">
				<button type="submit" name="siegel" value="ja" class="btn btn-primaer">
					Besiegeln und speichern
				</button>
				<button type="submit" name="siegel" value="nein" class="btn btn-sekundaer">
					Ohne Siegel speichern
				</button>
			</div>
		</section>
		<p class="leise ohne-abstand"><span class="pflicht">*</span> Pflichtfeld</p>
	</form>
</main>

<style>
	.ohne-abstand,
	.label-klein {
		margin: 0;
	}
	.ergebnis {
		display: flex;
		gap: 1rem;
		align-items: flex-start;
	}
	.portrait {
		flex: none;
		width: 96px;
		height: 128px;
		overflow: hidden;
		border-radius: 12px;
		background: var(--flaeche-tief);
	}
	.ergebnis h2 {
		margin: 0.1rem 0 0.3rem;
	}
	.formular {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}
	.abschnitt {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}
	.abschnitt h2 {
		margin: 0;
	}
	.feld {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		margin: 0;
	}
	fieldset {
		min-width: 0;
		border: none;
		padding: 0;
	}
	legend,
	label[for] {
		padding: 0;
		margin-bottom: 0.3rem;
		font-weight: 600;
	}
	.optionen {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 0.5rem;
	}
	.figuren {
		display: grid;
		/* with very large text one figure per row */
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 8.5rem), 1fr));
		gap: 0.5rem;
	}
	.option {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		min-height: 48px;
		padding: 0.5rem 0.75rem;
		background: var(--weiss);
		border: 1px solid var(--rand);
		border-radius: var(--radius-klein);
		cursor: pointer;
		overflow-wrap: anywhere;
	}
	.option:has(input:checked) {
		border: 2px solid var(--blau);
		background: var(--blau-hell);
	}
	.option input {
		width: 1.2rem;
		height: 1.2rem;
		margin: 0;
		flex: none;
		accent-color: var(--blau);
	}
	.figur-option {
		padding: 0.5rem;
		line-height: 1.2;
	}
	select {
		width: 100%;
		min-height: 48px;
		padding: 0.6rem 0.75rem;
		border: 1px solid var(--rand);
		border-radius: var(--radius-klein);
		font: inherit;
		background: var(--weiss);
		color: var(--text);
	}
	.ungueltig .option,
	select[aria-invalid='true'] {
		border-color: var(--rot);
	}
	.siegel {
		padding: 1rem;
		border: 1px solid var(--rand);
		border-radius: var(--radius);
		background: var(--weiss);
	}
	.pflicht {
		color: var(--rot);
	}
	.fehler {
		margin: 0;
		color: var(--rot);
		font-size: 0.9rem;
	}
	.fehler-zusammenfassung {
		margin: 0;
		padding: 0.75rem 1rem;
		background: var(--rot-hell);
		border: 1px solid var(--rot);
		border-radius: var(--radius);
		color: var(--rot);
		font-weight: 600;
	}
</style>
