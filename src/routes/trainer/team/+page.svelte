<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import { page } from '$app/state';
	import Klappe from '#lib/components/Klappe.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import SpielberichtFormular from '#lib/components/SpielberichtFormular.svelte';
	import { sperreBeimSenden } from '#lib/formular.js';
	import { datumKurz } from '#lib/spielplan.js';
	import { POSITION_LABEL } from '#lib/planung.js';

	let { data, form } = $props();

	let t = $derived(data.termin);
	let aufgeboten = $derived(data.spieler.filter((s) => t.aufgebot.includes(s.id)));
	// Paket 16 (2a/4): after a conflict the entered values stay and the form carries the current version
	let entwurf = $derived(form?.aufstellungEingabe ?? data.entwurf);
	let entwurfRev = $derived(form?.aufstellungRev ?? data.entwurf?.rev ?? 0);
	let bericht = $derived(form?.berichtEingabe ?? data.bericht);
	let berichtRev = $derived(form?.berichtRev ?? data.bericht?.rev ?? 0);
	let berichtStatus = $derived(
		!data.bericht ? 'noch keiner' : data.bericht.bestaetigt ? 'geprüft' : 'Entwurf'
	);
	// only the called-up players (plus anybody already in the report); without a call-up everybody
	let berichtSpieler = $derived.by(() => {
		if (!t.aufgebot.length) return data.spieler;
		const drin = JSON.stringify(bericht ?? {});
		return data.spieler.filter((s) => t.aufgebot.includes(s.id) || drin.includes(s.id));
	});
	// Paket 29: call-up grouped by position, with the reply as text and colour
	let gruppen = $derived(
		[...Object.entries(POSITION_LABEL), [null, 'Position offen']]
			.map(([id, text]) => ({ text, spieler: data.spieler.filter((s) => s.gruppe === id) }))
			.filter((g) => g.spieler.length)
	);
	let gewaehltAnzahl = $state(null);
	const zaehlen = (e) =>
		(gewaehltAnzahl = e.currentTarget.querySelectorAll('[name="spieler"]:checked').length);
	const antwortVon = (id) =>
		data.rueckmeldungen.find((r) => r.spielerId === id)?.antwort ?? 'offen';
	let offeneAntworten = $derived(data.zusammenfassung.offen + data.zusammenfassung.erneut);

	// Paket 23: which section is open. After an action the one just used, otherwise the next step:
	// no call-up → call-up, game over → report, else the replies.
	let gewaehlt = $derived(
		page.url.search.match(/^\?\/(\w+)/)?.[1] ?? page.url.searchParams.get('teil')
	);
	let naechster = $derived(
		!t.aufgebot.length ? 'aufgebot' : data.vorbei && !data.bericht?.bestaetigt ? 'bericht' : 'rueck'
	);
	const offen = (teil) =>
		(gewaehlt === 'bestaetigen' ? 'bericht' : (gewaehlt ?? naechster)) === teil;
	let kopiert = $state(false);
	async function kopieren() {
		try {
			await navigator.clipboard.writeText(data.erinnerung.text);
			kopiert = true;
		} catch {
			kopiert = false;
		}
	}
</script>

<svelte:head>
	<title>Team verwalten · FCWB Rückrunde</title>
</svelte:head>

{#if data.meldung}
	<Meldung oben text={data.meldung} schliessenHref={`/trainer/team?spiel=${t.terminId}`} />
{/if}
{#if form?.fehler}
	<Meldung oben typ="fehler" text={form.fehler} />
{/if}

<AppHeader
	titel="Team verwalten"
	untertitel="Aufgebot, Aufstellung und Spielbericht"
	zurueckHref="/trainer?bereich=mannschaft"
	zurueckText="Zur Mannschaft"
/>

<main class="inhalt">
	<form method="GET" class="karte formular">
		<label for="spiel-wahl">Spiel</label>
		<select id="spiel-wahl" name="spiel" value={t.terminId}>
			{#each data.spiele as s (s.id)}
				<option value={s.id}>{s.text}</option>
			{/each}
		</select>
		<button class="btn btn-sekundaer">Spiel wählen</button>
	</form>

	<Klappe
		id="aufgebot-titel"
		titel="Aufgebot"
		status={`${t.aufgebot.length} aufgeboten`}
		wichtig={!t.aufgebot.length}
		offen={offen('aufgebot')}
	>
		<p class="ohne-abstand"><strong>{t.gegner}, {datumKurz(t.datum)}, {t.zeit} Uhr</strong></p>
		<p class="leise ohne-abstand">
			Nur aufgebotene Spieler können für das Spiel antworten. Das Teamtraining gilt automatisch für
			alle.
		</p>
		<form
			method="POST"
			action="?/aufgebot"
			class="formular"
			onchange={zaehlen}
			{@attach sperreBeimSenden()}
		>
			<input type="hidden" name="spiel" value={t.terminId} />
			<fieldset>
				<legend>Spieler aufbieten</legend>
				<p class="ohne-abstand" role="status">
					<strong>{gewaehltAnzahl ?? t.aufgebot.length}</strong> von {data.spieler.length} ausgewählt
				</p>
				{#each gruppen as g (g.text)}
					<p class="gruppe">{g.text}</p>
					{#each g.spieler as s (s.id)}
						<label class="haken">
							<input
								type="checkbox"
								name="spieler"
								value={s.id}
								checked={t.aufgebot.includes(s.id)}
							/>
							<span class="wer">{s.name} <span class="leise">· {s.position}</span></span>
							{#if t.aufgebot.includes(s.id)}
								<span class="antwort {antwortVon(s.id)}">
									{data.antworten[antwortVon(s.id)] ?? 'Offen'}
								</span>
							{/if}
						</label>
					{/each}
				{/each}
			</fieldset>
			<button class="btn btn-primaer">Aufgebot speichern</button>
		</form>
		{#if t.aufgebot.length}
			<a class="btn btn-sekundaer" href="/trainer/aufstellung?spiel={t.terminId}">
				Weiter zur Aufstellung
			</a>
		{/if}
	</Klappe>

	<Klappe
		id="rueck-titel"
		titel="Rückmeldungen"
		status={offeneAntworten ? `${offeneAntworten} offen` : ''}
		wichtig={offeneAntworten > 0}
		offen={offen('rueck')}
	>
		{#if data.balken}
			<p class="ohne-abstand">
				Zugesagt <strong>{data.balken.zugesagt}</strong> · Unsicher
				<strong>{data.balken.unsicher}</strong> · Abgesagt <strong>{data.balken.abgesagt}</strong> ·
				Offen <strong>{data.balken.offen}</strong>
			</p>
		{/if}
		{#if data.rueckmeldungen.length === 0}
			<p class="leise ohne-abstand">Noch keine Rückmeldungen.</p>
		{/if}
		<ul class="liste">
			{#each data.rueckmeldungen as r (r.spielerId)}
				<li>
					<strong>{r.name}</strong>: {data.antworten[r.antwort] ?? 'nur gelesen'}
					{#if r.uhrzeit}· ab {r.uhrzeit}{/if}
					{#if r.grundLabel}· {r.grundLabel}{/if}
					{#if (r.version ?? 1) < t.version}· <em>vor der Änderung</em>{/if}
				</li>
			{/each}
		</ul>
		<p class="ohne-abstand">
			Offen oder neu zu bestätigen: {data.zusammenfassung.offen + data.zusammenfassung.erneut}
		</p>
	</Klappe>

	<!-- Paket 16 (B3): reminder only prepared, never sent by the app -->
	<Klappe
		id="erinnerung-titel"
		titel="Erinnerung vorbereiten"
		status=""
		wichtig={false}
		offen={offen('erinnern')}
	>
		<p class="leise ohne-abstand">
			Die App verschickt nichts. Kopiere den Text in den Team-Chat (oder SpielerPlus) und markiere,
			wen du erinnert hast. Wer schon geantwortet hat, ist nicht dabei.
		</p>
		{#if data.erinnerung.offen.length === 0}
			<p class="ohne-abstand">Alle Aufgebotenen haben geantwortet.</p>
		{:else}
			<label for="erinnerung-text">Text zum Kopieren</label>
			<textarea id="erinnerung-text" readonly rows="4">{data.erinnerung.text}</textarea>
			<button type="button" class="btn btn-sekundaer" onclick={kopieren}>Text kopieren</button>
			<p class="leise ohne-abstand" role="status">{kopiert ? 'Text kopiert.' : ''}</p>
			<form method="POST" action="?/erinnern" class="formular" {@attach sperreBeimSenden()}>
				<input type="hidden" name="spiel" value={t.terminId} />
				<fieldset>
					<legend>Erinnert</legend>
					{#each data.erinnerung.offen as o (o.id)}
						<label class="haken">
							<input type="checkbox" name="spieler" value={o.id} checked={!o.erinnertAm} />
							{o.name}
							{#if o.erinnertAm}
								<span class="leise">
									· erinnert am {new Date(o.erinnertAm).toLocaleDateString('de-CH')}
								</span>
							{/if}
						</label>
					{/each}
				</fieldset>
				<button class="btn btn-primaer">Als erinnert markieren</button>
			</form>
		{/if}
	</Klappe>

	<Klappe
		id="zeit-titel"
		titel="Kurzfristige Änderung"
		status=""
		wichtig={false}
		offen={offen('zeit')}
	>
		<form method="POST" action="?/zeit" class="formular" {@attach sperreBeimSenden()}>
			<input type="hidden" name="spiel" value={t.terminId} />
			<label for="neue-zeit">Neue Anpfiffzeit</label>
			<input id="neue-zeit" name="zeit" type="time" required />
			<label for="zeit-grund">Grund</label>
			<input id="zeit-grund" name="grund" maxlength="120" required />
			<button class="btn btn-sekundaer">Zeit ändern</button>
		</form>
	</Klappe>

	<Klappe
		id="aufst-titel"
		titel="Aufstellung {data.formation}"
		status={data.veroeffentlichtAm ? 'veröffentlicht' : 'Entwurf'}
		wichtig={false}
		offen={offen('aufstellung')}
	>
		{#if aufgeboten.length === 0}
			<p class="leise ohne-abstand">Zuerst Spieler aufbieten.</p>
		{:else}
			<p class="ohne-abstand">
				<a href="/trainer/aufstellung?spiel={t.terminId}">
					Zur Taktiktafel mit Formationen und Ersatzvorschlägen
				</a>
			</p>
			<form method="POST" action="?/aufstellung" class="formular" {@attach sperreBeimSenden()}>
				<input type="hidden" name="spiel" value={t.terminId} />
				<input type="hidden" name="rev" value={entwurfRev} />
				<input type="hidden" name="formation" value={data.formation} />
				{#each data.spots as s (s.id)}
					<div class="spot-zeile">
						<label for="spot-{s.id}">{s.kurz}</label>
						<select id="spot-{s.id}" name="spot-{s.id}">
							<option value="">offen</option>
							{#each aufgeboten as a (a.id)}
								<option value={a.id} selected={entwurf?.spots?.[s.id] === a.id}>
									{a.name}
								</option>
							{/each}
						</select>
						<label class="sr-only" for="aufgabe-{s.id}">Aufgabe {s.kurz}</label>
						<input
							id="aufgabe-{s.id}"
							name="aufgabe-{s.id}"
							maxlength="160"
							placeholder="Aufgabe (optional)"
							defaultValue={entwurf?.aufgaben?.[s.id] ?? ''}
						/>
					</div>
				{/each}
				<label for="hinweis">Taktischer Hinweis</label>
				<textarea id="hinweis" name="hinweis" maxlength="300" rows="3"
					>{entwurf?.hinweis ?? ''}</textarea
				>
				<p class="leise ohne-abstand">Wer keine Position hat, sitzt auf der Ersatzbank.</p>
				<button class="btn btn-sekundaer" name="veroeffentlichen" value="nein">
					Entwurf speichern
				</button>
				<button class="btn btn-primaer" name="veroeffentlichen" value="ja">
					Speichern und veröffentlichen
				</button>
				{#if data.veroeffentlichtAm}
					<p class="leise ohne-abstand">
						Bereits veröffentlicht; ein neuer Entwurf ersetzt die Version erst beim Veröffentlichen.
					</p>
				{/if}
			</form>
		{/if}
	</Klappe>

	<Klappe
		id="ank-titel"
		titel="Ankündigung an das Team"
		status=""
		wichtig={false}
		offen={offen('ankuendigung')}
	>
		<form method="POST" action="?/ankuendigung" class="formular" {@attach sperreBeimSenden()}>
			<input type="hidden" name="spiel" value={t.terminId} />
			<label for="ank-text">Text</label>
			<textarea id="ank-text" name="text" maxlength="500" rows="3" required></textarea>
			<label for="ank-frage">Umfrage (optional)</label>
			<input id="ank-frage" name="frage" maxlength="120" />
			{#each [1, 2, 3, 4] as i (i)}
				<label class="sr-only" for="ank-option-{i}">Antwort {i}</label>
				<input id="ank-option-{i}" name="option" maxlength="60" placeholder="Antwort {i}" />
			{/each}
			<button class="btn btn-sekundaer">Veröffentlichen</button>
		</form>
	</Klappe>

	<Klappe
		id="bericht-titel"
		titel="Spielbericht"
		status={berichtStatus}
		wichtig={Boolean(data.bericht && !data.bericht.bestaetigt)}
		offen={offen('bericht')}
	>
		<p class="leise ohne-abstand">
			Nur ein bestätigter Bericht zählt in der Statistik. Die Einsatzminuten rechnet die App aus.
		</p>
		{#if data.liveBeendet && !data.bericht}
			<a class="btn btn-primaer" href="/trainer/live?spiel={t.terminId}#bericht-titel">
				Aus dem Live-Modus übernehmen
			</a>
		{/if}
		{#if data.bericht?.korrigiert}
			<p class="warnung ohne-abstand" role="status">
				Nach der Bestätigung korrigiert: Der Bericht zählt erst wieder, wenn er neu bestätigt ist.
			</p>
		{/if}
		{#if data.bericht && !data.bericht.bestaetigt}
			<form method="POST" action="?/bestaetigen" {@attach sperreBeimSenden()}>
				<input type="hidden" name="spiel" value={t.terminId} />
				<input type="hidden" name="rev" value={data.bericht.rev ?? 0} />
				<button class="btn btn-primaer">Bericht so bestätigen</button>
			</form>
		{/if}
		{#key `${t.terminId}-${berichtRev}`}
			<SpielberichtFormular
				spielId={t.terminId}
				rev={berichtRev}
				{bericht}
				spieler={berichtSpieler}
				vorschlagElf={data.vorschlagElf}
			/>
		{/key}
	</Klappe>

	<Klappe
		id="stimme-titel"
		titel="Trainerstimme Spieler des Spiels"
		status={data.trainerGestimmt ? 'abgegeben' : ''}
		wichtig={false}
		offen={offen('trainerstimme')}
	>
		<form method="POST" action="?/trainerstimme" class="formular" {@attach sperreBeimSenden()}>
			<input type="hidden" name="spiel" value={t.terminId} />
			{#if data.trainerGestimmt}
				<p class="ohne-abstand">
					Die Trainerstimme für dieses Spiel ist abgegeben. Trainer und Co-Trainer haben zusammen
					eine Stimme.
				</p>
			{:else}
				<p class="leise ohne-abstand">Eine gemeinsame Stimme für Trainer und Co-Trainer.</p>
				<label for="stimme-fuer">Stimme (zählt doppelt)</label>
				<select id="stimme-fuer" name="fuer" required>
					<option value="">Bitte wählen</option>
					{#each aufgeboten.length ? aufgeboten : data.spieler as s (s.id)}
						<option value={s.id}>{s.name}</option>
					{/each}
				</select>
				<button class="btn btn-sekundaer">Stimme abgeben</button>
			{/if}
		</form>
	</Klappe>
</main>

<style>
	.ohne-abstand {
		margin: 0;
	}
	.formular {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}
	fieldset {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		margin: 0;
		padding: 0;
		border: 0;
		min-width: 0;
	}
	legend,
	label {
		font-weight: 700;
	}
	.gruppe {
		margin: 0.6rem 0 0;
		color: var(--akzent-text);
		font-size: var(--schrift-klein);
		font-weight: 800;
	}
	.wer {
		flex: 1;
		min-width: 0;
	}
	.antwort {
		padding: 0.1rem 0.55rem;
		border: 1px solid currentcolor;
		border-radius: var(--radius-rund);
		color: var(--text-leise);
		font-size: var(--schrift-klein);
		font-weight: 700;
	}
	.antwort.dabei,
	.antwort.verspaetet {
		color: var(--gruen);
	}
	.antwort.unsicher {
		color: var(--gelb);
	}
	.antwort.abwesend {
		color: var(--rot);
	}
	.haken {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		min-height: 44px;
		font-weight: 400;
	}
	.haken input {
		width: 22px;
		height: 22px;
	}
	.liste {
		margin: 0;
		padding-left: 1.1rem;
	}
	.spot-zeile {
		display: grid;
		grid-template-columns: 2.5rem minmax(0, 1fr);
		gap: 0.3rem 0.5rem;
		align-items: center;
	}
	.spot-zeile input {
		grid-column: 2;
	}
	select,
	input:not([type='checkbox']),
	textarea {
		width: 100%;
		min-width: 0;
		min-height: 48px;
		padding: 0.5rem 0.6rem;
		border: 1px solid var(--rand);
		border-radius: var(--radius-klein);
		background: var(--weiss);
		color: var(--text);
		font: inherit;
		font-weight: 400;
	}
</style>
