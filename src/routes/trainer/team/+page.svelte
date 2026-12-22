<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import { sperreBeimSenden } from '#lib/formular.js';
	import { datumKurz } from '#lib/spielplan.js';

	let { data, form } = $props();

	let t = $derived(data.termin);
	let aufgeboten = $derived(data.spieler.filter((s) => t.aufgebot.includes(s.id)));
	// Paket 16 (2a/4): after a conflict the entered values stay and the form carries the current version
	let entwurf = $derived(form?.aufstellungEingabe ?? data.entwurf);
	let entwurfRev = $derived(form?.aufstellungRev ?? data.entwurf?.rev ?? 0);
	let bericht = $derived(form?.berichtEingabe ?? data.bericht);
	let berichtRev = $derived(form?.berichtRev ?? data.bericht?.rev ?? 0);
	const minutenVon = (id) => bericht?.minuten?.[id] ?? '';
	const ereignis = (art) => bericht?.ereignisse?.filter((e) => e.art === art) ?? [];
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

<AppHeader
	titel="Team verwalten"
	untertitel="Aufgebot, Aufstellung und Spielbericht"
	zurueckHref="/trainer"
	zurueckText="Zum Trainer-Bereich"
/>

<main class="inhalt">
	{#if data.meldung}
		<Meldung text={data.meldung} schliessenHref={`/trainer/team?spiel=${t.terminId}`} />
	{/if}
	{#if form?.fehler}
		<Meldung typ="fehler" text={form.fehler} />
	{/if}

	<form method="GET" class="karte formular">
		<label for="spiel-wahl">Spiel</label>
		<select id="spiel-wahl" name="spiel" value={t.terminId}>
			{#each data.spiele as s (s.id)}
				<option value={s.id}>{s.text}</option>
			{/each}
		</select>
		<button class="btn btn-sekundaer">Spiel wählen</button>
	</form>

	<section class="karte formular" aria-labelledby="aufgebot-titel">
		<h2 id="aufgebot-titel">Aufgebot · {t.gegner}, {datumKurz(t.datum)}, {t.zeit} Uhr</h2>
		<p class="leise ohne-abstand">
			Nur aufgebotene Spieler können für das Spiel antworten. Das Teamtraining gilt automatisch für
			alle.
		</p>
		<form method="POST" action="?/aufgebot" class="formular" {@attach sperreBeimSenden()}>
			<input type="hidden" name="spiel" value={t.terminId} />
			<fieldset>
				<legend>Spieler aufbieten</legend>
				{#each data.spieler as s (s.id)}
					<label class="haken">
						<input
							type="checkbox"
							name="spieler"
							value={s.id}
							checked={t.aufgebot.includes(s.id)}
						/>
						{s.name} <span class="leise">· {s.position}</span>
					</label>
				{/each}
			</fieldset>
			<button class="btn btn-primaer">Aufgebot speichern</button>
		</form>
		{#if t.aufgebot.length}
			<a class="btn btn-sekundaer" href="/trainer/aufstellung?spiel={t.terminId}">
				Weiter zur Aufstellung
			</a>
		{/if}
	</section>

	<section class="karte formular" aria-labelledby="rueck-titel">
		<h2 id="rueck-titel">Rückmeldungen (nur für Trainer)</h2>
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
	</section>

	<!-- Paket 16 (B3): reminder only prepared, never sent by the app -->
	<section class="karte formular" aria-labelledby="erinnerung-titel">
		<h2 id="erinnerung-titel">Erinnerung vorbereiten</h2>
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
	</section>

	<section class="karte formular" aria-labelledby="zeit-titel">
		<h2 id="zeit-titel">Kurzfristige Änderung</h2>
		<form method="POST" action="?/zeit" class="formular" {@attach sperreBeimSenden()}>
			<input type="hidden" name="spiel" value={t.terminId} />
			<label for="neue-zeit">Neue Anpfiffzeit</label>
			<input id="neue-zeit" name="zeit" type="time" required />
			<label for="zeit-grund">Grund</label>
			<input id="zeit-grund" name="grund" maxlength="120" required />
			<button class="btn btn-sekundaer">Zeit ändern</button>
		</form>
	</section>

	<section class="karte formular" aria-labelledby="aufst-titel">
		<h2 id="aufst-titel">Aufstellung {data.formation}</h2>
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
	</section>

	<section class="karte formular" aria-labelledby="ank-titel">
		<h2 id="ank-titel">Ankündigung an das Team</h2>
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
	</section>

	<section class="karte formular" aria-labelledby="bericht-titel">
		<h2 id="bericht-titel">Spielbericht</h2>
		<p class="leise ohne-abstand">
			Nur ein bestätigter Bericht zählt in der Statistik. Mehrfachnennung: denselben Spieler in
			mehreren Feldern wählen.
		</p>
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
		<form method="POST" action="?/bericht" class="formular" {@attach sperreBeimSenden()}>
			<input type="hidden" name="spiel" value={t.terminId} />
			<input type="hidden" name="rev" value={berichtRev} />
			<div class="resultat">
				<label>
					Tore FCWB <input
						name="toreFuer"
						type="number"
						min="0"
						max="30"
						required
						defaultValue={bericht?.toreFuer ?? ''}
					/>
				</label>
				<label>
					Gegentore <input
						name="toreGegen"
						type="number"
						min="0"
						max="30"
						required
						defaultValue={bericht?.toreGegen ?? ''}
					/>
				</label>
			</div>
			{#each Object.entries(data.arten) as [art, text] (art)}
				<fieldset>
					<legend>{text}</legend>
					{#each [0, 1, 2] as i (i)}
						<label class="sr-only" for="{art}-{i}">{text} {i + 1}</label>
						<select id="{art}-{i}" name={art}>
							<option value="">–</option>
							{#each data.spieler as s (s.id)}
								<option value={s.id} selected={ereignis(art)[i]?.spielerId === s.id}>
									{s.name}
								</option>
							{/each}
						</select>
					{/each}
				</fieldset>
			{/each}
			<fieldset>
				<legend>Spielminuten</legend>
				{#each data.spieler as s (s.id)}
					<label class="minuten">
						{s.name}
						<input
							name="minuten-{s.id}"
							type="number"
							min="0"
							max="130"
							defaultValue={minutenVon(s.id)}
						/>
					</label>
				{/each}
			</fieldset>
			<label class="haken">
				<input type="checkbox" name="bestaetigt" value="ja" checked={bericht?.bestaetigt} />
				Bericht ist geprüft und bestätigt
			</label>
			<button class="btn btn-primaer">Spielbericht speichern</button>
		</form>
	</section>

	<section class="karte formular" aria-labelledby="stimme-titel">
		<h2 id="stimme-titel">Trainerstimme Spieler des Spiels</h2>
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
	</section>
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
	h2 {
		margin: 0;
		font-size: 1.2rem;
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
	.resultat {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.5rem;
	}
	.resultat label,
	.minuten {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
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
