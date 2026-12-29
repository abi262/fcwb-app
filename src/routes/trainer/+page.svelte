<script>
	// Paket 23: five short areas instead of one long page (?bereich=…). The overview is the control centre
	// with real data only; every form is in exactly one area.
	import AppHeader from '#lib/components/AppHeader.svelte';
	import Wochenstand from '#lib/components/Wochenstand.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import TrainerEinheit from '#lib/components/TrainerEinheit.svelte';
	import { zaehltAlsErledigt } from '#lib/status.js';
	import { BEREICHE } from '#lib/trainerbereich.js';
	import { sperreBeimSenden } from '#lib/formular.js';

	let { data, form } = $props();

	let anzahlErledigt = $derived(data.einheiten.filter((e) => zaehltAlsErledigt(e.status)).length);
	let d = $derived(data.dashboard);
	let bereich = $derived(form?.teamzielFehler ? 'organisation' : data.bereich);
	let titel = $derived(BEREICHE.find((b) => b.id === bereich)?.text ?? '');
	let spiel = $derived(d.termin ? `?spiel=${d.termin.terminId}` : '');
	const BALKEN = [
		{ id: 'zugesagt', text: 'Zugesagt' },
		{ id: 'unsicher', text: 'Unsicher' },
		{ id: 'abgesagt', text: 'Abgesagt' },
		{ id: 'offen', text: 'Offen' }
	];
</script>

<svelte:head>
	<title>
		{bereich === 'uebersicht' ? '' : `${titel} · `}Trainer-Bereich · FCWB Rückrunde
	</title>
</svelte:head>

{#if data.meldung}
	<Meldung oben text={data.meldung.text} schliessenHref="/trainer" />
{/if}
{#if form?.fehler}
	<Meldung oben typ="fehler" text={form.fehler} />
{/if}

{#if form?.teamzielFehler}
	<Meldung oben typ="fehler" text={form.teamzielFehler} />
{/if}

<AppHeader
	titel={bereich === 'uebersicht' ? 'Trainer-Bereich' : titel}
	untertitel={bereich === 'uebersicht' ? 'Alles Wichtige für die 2. Mannschaft' : ''}
	zurueckHref={bereich === 'uebersicht' ? '/' : '/trainer'}
	zurueckText={bereich === 'uebersicht' ? 'Zur Wochenübersicht' : 'Zur Übersicht'}
/>

<!-- next match with the replies; the main action only on the overview -->
{#snippet spielKarte(mitAktion)}
	<section class="karte dashboard" aria-labelledby="termin-titel">
		<p class="label-klein">Nächstes Spiel{d.termin?.bis ? ` · ${d.termin.bis}` : ''}</p>
		{#if d.termin}
			<h2 id="termin-titel">{d.termin.text.replaceAll(' · ', '\u00a0· ')}</h2>
			{#if d.balken}
				<div class="balken" aria-hidden="true">
					{#each BALKEN as b (b.id)}
						{#if d.balken[b.id]}
							<span class="teil {b.id}" style:flex-grow={d.balken[b.id]}></span>
						{/if}
					{/each}
				</div>
				<ul class="zahlen">
					{#each BALKEN as b (b.id)}
						<li class={b.id}><strong>{d.balken[b.id]}</strong> {b.text}</li>
					{/each}
				</ul>
				<p class="leise ohne-abstand">{d.termin.aufgebot} Spieler im Aufgebot</p>
			{:else}
				<p class="ohne-abstand">Noch kein Aufgebot: Es gibt noch keine Antworten.</p>
			{/if}
			{#if mitAktion}
				<!-- Paket 19: the main action sits on the next match, like the Paket 16 mockup -->
				<a
					class="btn btn-primaer termin-aktion"
					href="/trainer/team?spiel={d.termin.terminId}#{d.balken
						? 'rueck-titel'
						: 'aufgebot-titel'}"
				>
					{d.balken ? 'Rückmeldungen verwalten' : `Aufgebot für ${d.termin.gegner} festlegen`}
				</a>
			{/if}
		{:else}
			<h2 id="termin-titel">Kein Spiel mehr in dieser Rückrunde</h2>
		{/if}
	</section>
{/snippet}

<main class="inhalt">
	{#if bereich === 'uebersicht'}
		<!-- fictional coach, decorative (static/ardor23, no real person) -->
		<div class="coach">
			<img src="/ardor23/trainer.webp" alt="" width="860" height="1075" decoding="async" />
			<div>
				<p class="gross">Dein Team.</p>
				<p class="gross cyan">Dein Plan.</p>
			</div>
		</div>

		{@render spielKarte(true)}

		<section class="karte" aria-labelledby="erledigen-titel">
			<h2 id="erledigen-titel">Zu erledigen</h2>
			{#if d.aufgaben.length}
				<ul class="aufgaben">
					{#each d.aufgaben as a (a.id)}
						<li><a href={a.href}>{a.text}</a></li>
					{/each}
				</ul>
			{:else}
				<p class="ohne-abstand">Im Moment ist nichts Weiteres offen.</p>
			{/if}
		</section>

		<section aria-labelledby="zentrale-titel">
			<h2 id="zentrale-titel">Steuerzentrale</h2>
			<ul class="zentrale">
				{#each d.zentrale as k (k.id)}
					<li>
						<a href={k.href} class="kachel" class:wichtig={k.wichtig}>
							<span class="name">{k.titel}</span>
							<strong>{k.wert}</strong>
							{#if k.text}<span class="leise">{k.text}</span>{/if}
							{#if k.wichtig}<span class="marke-offen">Zu tun</span>{/if}
						</a>
					</li>
				{/each}
			</ul>
		</section>

		<section class="karte" aria-labelledby="beteiligung-titel">
			<h2 id="beteiligung-titel">Trainingsbeteiligung diese Woche</h2>
			{#if d.beteiligung}
				<p class="ohne-abstand">
					<strong>{d.beteiligung.prozent} %</strong> · {d.beteiligung.erledigt} von {d.beteiligung
						.total} geplanten Einheiten im Team erledigt
				</p>
			{:else}
				<p class="ohne-abstand">Noch keine Daten: Diese Woche ist noch keine Einheit geplant.</p>
			{/if}
		</section>
	{:else if bereich === 'planung'}
		{#if d.woche}
			<section class="karte" aria-labelledby="woche-titel">
				<p class="label-klein">Diese Woche · Woche {d.woche.nr} von 12</p>
				<h2 id="woche-titel">{d.woche.schwerpunkt}</h2>
				<p class="ohne-abstand">Status: <strong>{d.woche.status}</strong></p>
				<a class="btn btn-sekundaer termin-aktion" href="/trainer/woche/{d.woche.nr}">
					Aktuelle Woche öffnen
				</a>
			</section>
		{/if}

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
		<!-- Paket 28: one main action (new unit); the other two ways are rows below the list -->
		<nav class="wege" aria-label="Weitere Planung">
			<a class="karte weg" href="/trainer/woche">
				<strong>Teamwochen planen und freigeben</strong><span>Schwerpunkt für alle Spieler</span>
			</a>
			<!-- Exercise clips: released one by one (README 4.1.7) -->
			<a class="karte weg" href="/trainer/videos">
				<strong>Übungsvideos prüfen und freigeben</strong><span>
					Erst danach für Spieler sichtbar
				</span>
			</a>
		</nav>
	{:else if bereich === 'mannschaft'}
		<nav class="wege" aria-label="Aufgebot">
			<a class="karte weg" href="/trainer/team{spiel}#aufgebot-titel">
				<strong>Aufgebot</strong><span>Spieler für das nächste Spiel wählen</span>
			</a>
			<a class="karte weg" href="/trainer/team{spiel}#rueck-titel">
				<strong>Rückmeldungen</strong><span>Zusagen, Absagen und offene Antworten</span>
			</a>
			<a class="karte weg" href="/trainer/team{spiel}#ank-titel">
				<strong>Ankündigung</strong><span>Nachricht oder Umfrage an das Team</span>
			</a>
		</nav>
		<!-- Training plans per player (README 4.1.2) -->
		<section aria-labelledby="spieler-titel">
			<h2 id="spieler-titel">Spieler und Trainingspläne</h2>
			<ul class="liste">
				{#each data.uebersicht as s (s._id)}
					<li>
						<a class="karte spieler-zeile" href={`/trainer/spieler/${s._id}`}>
							<span class="titel">{s.name}</span>
							<span class="leise">
								{s.position ?? 'Profil fehlt noch'}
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
						<details class="verlauf">
							<summary>Verlauf <span class="sr-only">von {s.name}</span></summary>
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
						</details>
					</li>
				{/each}
			</ul>
		</section>
	{:else if bereich === 'spieltag'}
		{@render spielKarte(false)}

		<nav class="wege" aria-label="Spieltag">
			<a class="karte weg" href="/trainer/aufstellung{spiel}">
				<strong>Aufstellung</strong><span>Taktiktafel, Formation, Veröffentlichen</span>
			</a>
			<a class="karte weg" href="/trainer/live{spiel}">
				<strong>Live-Modus</strong><span>Startelf, Tore, Karten, Wechsel, Spielende</span>
			</a>
			<a class="karte weg" href="/trainer/team{spiel}#bericht-titel">
				<strong>Spielbericht</strong><span>Resultat und Spielminuten prüfen und bestätigen</span>
			</a>
			<a class="karte weg" href="/trainer/team{spiel}#zeit-titel">
				<strong>Kurzfristige Änderung</strong><span>Neue Zeit melden, Zusagen neu einholen</span>
			</a>
		</nav>
	{:else}
		<nav class="wege" aria-label="Organisation">
			<a class="karte weg" href="/trainer/einsaetze">
				<strong>Einsätze und Helfer ({d.einsaetze})</strong><span>
					Ämtli, Helfer, Anlässe und Fahrten
				</span>
			</a>
		</nav>
		{#if d.offeneEinsaetze.length}
			<section class="karte" aria-label="Freie Helferplätze">
				<h3>Freie Helferplätze</h3>
				<ul class="helfer">
					{#each d.offeneEinsaetze as e (e._id)}
						<li>
							<strong>{e.titel}</strong> · {e.wann} · {e.frei}
							{e.frei === 1 ? 'Platz' : 'Plätze'} frei
						</li>
					{/each}
				</ul>
			</section>
		{/if}
		<section class="karte" aria-labelledby="teamziel-titel">
			<h2 id="teamziel-titel">Teamziel</h2>
			<form
				method="POST"
				action="?/teamziel&bereich=organisation"
				class="formular"
				{@attach sperreBeimSenden()}
			>
				<input type="hidden" name="rev" value={d.teamziel.rev} />
				<label for="teamziel">Ziel für alle Spieler (sichtbar auf «Heute» und «Team»)</label>
				<input
					id="teamziel"
					name="teamziel"
					maxlength="120"
					value={form?.teamziel ?? d.teamziel.text}
					aria-invalid={form?.teamzielFehler ? 'true' : undefined}
					aria-describedby={form?.teamzielFehler ? 'teamziel-fehler' : undefined}
				/>
				{#if form?.teamzielFehler}
					<p class="fehler" id="teamziel-fehler">{form.teamzielFehler}</p>
				{/if}
				{#if d.teamziel.von}
					<p class="leise ohne-abstand">
						Zuletzt geändert von {d.teamziel.von === 'co' ? 'Co-Trainer' : 'Trainer'}
					</p>
				{/if}
				<button class="btn btn-sekundaer">Teamziel speichern</button>
			</form>
		</section>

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
					<a class="btn btn-sekundaer" href="/trainer?bereich=organisation">Abbrechen</a>
				</div>
			</section>
		{/if}

		<!-- Prototype only: for the usability test, so every person starts with the same data -->
		<section class="reset-bereich" aria-labelledby="reset-bereich-titel">
			<h2 id="reset-bereich-titel">Prototyp: Testdaten</h2>
			<p class="leise ohne-abstand">
				Vor jeder Testperson: stellt die Beispieldaten wieder her, für alle Spieler.
			</p>
			<a class="btn btn-gefahr-sekundaer" href="/trainer?zuruecksetzen=1">
				Testdaten zurücksetzen …
			</a>
		</section>
	{/if}
</main>

<style>
	.verlauf summary::after {
		content: '+';
		margin-left: 0.4rem;
	}
	.verlauf[open] summary::after {
		content: '−';
	}
	.verlauf summary {
		display: flex;
		align-items: center;
		min-height: 44px;
		padding-inline: 1rem;
		color: var(--akzent-text);
		font-weight: 700;
		cursor: pointer;
	}
	.fehler {
		margin: 0;
		color: var(--rot);
		font-size: var(--schrift-klein);
	}
	.coach {
		position: relative;
		display: flex;
		align-items: flex-end;
		min-height: 230px;
		margin: calc(-1 * var(--abstand-3)) calc(-1 * var(--abstand-4)) 0;
		overflow: hidden;
		background: var(--hintergrund);
	}
	.coach img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 50% 12%;
		mask-image: linear-gradient(#000 62%, transparent);
	}
	.coach div {
		position: relative;
		padding: 0 var(--abstand-4) 0.4rem;
		text-shadow:
			0 2px 8px var(--hintergrund),
			0 0 20px var(--hintergrund);
	}
	.gross {
		margin: 0;
		color: #fff;
		font:
			italic 900 1.7rem/1.05 Arial,
			Helvetica,
			sans-serif;
		text-transform: uppercase;
	}
	.cyan {
		color: var(--eis);
	}
	.zentrale {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 9.2rem), 1fr));
		gap: 0.6rem;
		margin: 0.5rem 0 0;
		padding: 0;
		list-style: none;
	}
	.kachel {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
		height: 100%;
		min-height: 92px;
		padding: 0.7rem 0.8rem;
		border: 1px solid var(--rand-leicht);
		border-radius: var(--radius);
		background: var(--karte-verlauf);
		color: var(--text);
		text-decoration: none;
	}
	.kachel:hover {
		border-color: var(--eis);
	}
	.kachel.wichtig {
		border-color: #c99a2e;
	}
	.name {
		color: var(--akzent-text);
		font-size: 0.85rem;
		font-weight: 700;
	}
	.kachel strong {
		font-size: 1.12rem;
		overflow-wrap: anywhere;
	}
	.kachel .leise {
		font-size: 0.82rem;
	}
	.marke-offen {
		align-self: flex-start;
		margin-top: auto;
		padding: 0.05rem 0.5rem;
		border-radius: 99px;
		background: #4a3608;
		color: #ffe39b;
		font-size: 0.75rem;
		font-weight: 700;
	}
	.wege {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
	}
	.weg {
		display: flex;
		flex-direction: column;
		gap: 0.1rem;
		min-height: 56px;
		padding: 0.8rem 1rem;
		color: var(--text-leise);
		text-decoration: none;
	}
	.weg strong {
		color: var(--akzent-text);
		font-size: 1.08rem;
	}
	.weg:hover {
		border-color: var(--eis);
	}
	.ohne-abstand {
		margin: 0;
	}
	.dashboard h2,
	.karte h2 {
		margin: 0 0 0.4rem;
	}
	.label-klein {
		margin: 0;
		font-size: var(--schrift-klein);
		color: var(--text-leise);
		text-transform: uppercase;
		letter-spacing: 0.06em;
		font-weight: 700;
	}
	.balken {
		display: flex;
		height: 12px;
		border-radius: 999px;
		overflow: hidden;
		background: var(--rand-leicht);
		margin: 0.4rem 0;
	}
	.teil {
		flex-basis: 0;
	}
	.teil.zugesagt {
		background: var(--gruen);
	}
	.teil.unsicher {
		background: var(--gelb);
	}
	.teil.abgesagt {
		background: var(--rot);
	}
	.teil.offen {
		background: var(--text-leise);
	}
	.zahlen {
		list-style: none;
		margin: 0 0 0.3rem;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 0.3rem;
		font-size: var(--schrift-klein);
	}
	.zahlen strong {
		display: block;
		font-size: 1.3rem;
	}
	.termin-aktion {
		margin-top: 0.9rem;
		text-align: center;
	}
	.aufgaben {
		margin: 0 0 0.6rem;
		padding-left: 1.1rem;
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}
	.aufgaben a {
		color: var(--akzent-text);
		font-weight: 700;
		/* inline keeps the list bullet on the first line when the task text wraps at 360 px */
		display: inline;
		line-height: 1.6;
	}
	h3 {
		margin: 0.6rem 0 0.3rem;
		font-size: 1rem;
	}
	.helfer {
		margin: 0 0 0.6rem;
		padding-left: 1.1rem;
	}
	.formular {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}
	.formular label {
		font-weight: 700;
	}
	.formular input {
		min-height: 48px;
		padding: 0.6rem 0.8rem;
		border: 1px solid var(--rand);
		border-radius: var(--radius);
		background: var(--flaeche-tief);
		color: var(--text);
		font: inherit;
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
