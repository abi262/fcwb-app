<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import TeamwocheKarte from '#lib/components/TeamwocheKarte.svelte';
	import Unterreiter from '#lib/components/Unterreiter.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import OptionZeile from '#lib/components/OptionZeile.svelte';
	import RueckmeldeFormular from '#lib/components/RueckmeldeFormular.svelte';
	import { SPOTS } from '#lib/aufstellung.js';
	import { datumKurz, wochentagVon } from '#lib/spielplan.js';
	import { sperreBeimSenden } from '#lib/formular.js';
	import Icon from '#lib/components/Icon.svelte';
	import SpielPlakat from '#lib/components/SpielPlakat.svelte';
	import Spielfeld from '#lib/components/Spielfeld.svelte';
	import CharakterFigur from '#lib/components/CharakterFigur.svelte';
	import { FELDER } from '#lib/sichtbarkeit.js';
	import { DATENSCHUTZ_HINWEIS } from '#lib/ardor.js';

	let { data, form } = $props();

	let t = $derived(data.termin);
	let titel = $derived(data.bereiche.find((b) => b.id === data.bereich)?.text ?? 'Übersicht');
	const ZUSAMMEN = [
		['dabei', 'Dabei'],
		['verspaetet', 'Verspätet'],
		['unsicher', 'Unsicher'],
		['abwesend', 'Abwesend'],
		['offen', 'Noch offen'],
		['erneut', 'Erneut bestätigen']
	];
</script>

<svelte:head>
	<title>Team · {titel} · FCWB Rückrunde</title>
</svelte:head>

{#if form?.einsatzFehler}
	<Meldung oben typ="fehler" text={form.einsatzFehler} />
{/if}

{#if form?.fehler}
	<Meldung oben typ="fehler" text={form.fehler} />
{/if}

{#if data.meldung}
	<Meldung oben text={data.meldung} schliessenHref={`/team?bereich=${data.bereich}`} />
{/if}

<AppHeader
	titel="Team"
	untertitel={`${data.team.name}\u00a0· ${data.system.replaceAll('-', '\u2011')}`}
/>

{#snippet antwort(r)}
	<p class="gespeichert ohne-abstand">
		<Icon name="haken" groesse={20} />
		<span>
			Deine Antwort: <strong>{data.antworten[r.antwort]}</strong>
			{#if r.uhrzeit}· ab {r.uhrzeit} Uhr{/if}
			{#if r.grundLabel}· Grund: {r.grundLabel} (nur für Trainer sichtbar){/if}
		</span>
	</p>
{/snippet}

<main class="inhalt">
	<Unterreiter reiter={data.bereiche} aktiv={data.bereich} label="Bereiche im Team" basis="/team" />

	{#if data.nurAnsehen}
		<p class="karte ohne-abstand">{data.nurAnsehen}</p>
	{/if}

	{#if data.bereich === 'uebersicht'}
		<!-- Paket 28: what is next for the team comes first, the general explanation of the system last -->
		{#if t}
			<SpielPlakat
				spiel={t}
				titel={data.spielDieseWoche ? 'Spiel dieser Woche' : 'Nächstes Spiel'}
				id="spiele-titel"
			>
				{#if data.saison && data.saison.modus !== 'Aufbau'}
					<p class="ohne-abstand"><span class="chip">{data.saison.modusLabel}</span></p>
				{/if}
				{#if t.darfAntworten && !data.nurAnsehen && (!t.eigene || t.eigeneErneut)}
					<p class="warnung ohne-abstand">Du bist aufgeboten. Deine Antwort fehlt noch.</p>
				{/if}
				<div class="zwei-knoepfe">
					<a class="btn btn-primaer" href="/team?bereich=spieltag">Zum Spieltag</a>
					<a class="btn btn-sekundaer" href="/team/spielplan">Spielplan und Tabelle</a>
				</div>
			</SpielPlakat>
		{:else}
			<section class="karte" aria-labelledby="spiele-titel">
				<h2 id="spiele-titel" class="klein">Nächstes Spiel</h2>
				<p class="leise ohne-abstand">Alle aufgeführten Spiele sind gespielt.</p>
				<a class="btn btn-sekundaer" href="/team/spielplan">Spielplan und Tabelle</a>
			</section>
		{/if}

		{#if data.training}
			<section class="karte" aria-labelledby="training-titel">
				<p class="label-klein">Nächstes Teamtraining · für alle eingeplant</p>
				<h2 id="training-titel" class="klein">
					Teamtraining {wochentagVon(data.training.datum)}, {datumKurz(data.training.datum)}
				</h2>
				<p class="ohne-abstand">{data.training.zeit} Uhr · 90 Min.</p>
				{#if data.training.eigene}{@render antwort(data.training.eigene)}{/if}
				{#if !data.nurAnsehen}
					<RueckmeldeFormular
						terminId={data.training.terminId}
						antworten={data.antworten}
						gruende={data.gruende}
						eigene={data.training.eigene}
						idPrefix="training"
					/>
				{/if}
				<p class="leise ohne-abstand klein-text">Vorschau: Verbindlich bleibt SpielerPlus.</p>
			</section>
		{/if}

		<OptionZeile
			href="/team/rangliste"
			titel="Rangliste der Woche"
			text={data.inRangliste
				? 'Du machst mit. Gezählt werden Einheiten aus deinem Wochenplan.'
				: 'Freiwillig. Du machst nicht mit und bist für andere nicht sichtbar.'}
			icon="stern"
		/>

		{#if data.teamwoche}
			<TeamwocheKarte woche={data.teamwoche} trainer={data.team.trainer} system={data.system} />
		{:else if data.nr}
			<p class="karte leise ohne-abstand">
				Teamwoche {data.nr}: {data.team.trainer} hat den Schwerpunkt noch nicht freigegeben.
			</p>
		{:else}
			<p class="karte leise ohne-abstand">
				Die Rückrunde beginnt am 18.01.2027. Ab dann steht hier der Schwerpunkt der Woche.
			</p>
		{/if}

		{#if data.ankuendigungen.length}
			<section class="karte" aria-labelledby="ank-titel">
				<h2 id="ank-titel" class="klein">Ankündigungen</h2>
				{#each data.ankuendigungen as a (a._id)}
					<article class="ankuendigung">
						{#if a.art === 'aufstieg'}
							<p class="label-klein ohne-abstand">Aufstieg · vom Spieler selbst geteilt</p>
						{/if}
						<p class="ohne-abstand">{a.text}</p>
						<form
							method="POST"
							action="?/reagieren"
							class="reaktionen"
							{@attach sperreBeimSenden()}
						>
							<input type="hidden" name="id" value={a._id} />
							{#each data.reaktionen as r (r)}
								<button
									class="reaktion"
									disabled={Boolean(data.nurAnsehen)}
									name="reaktion"
									value={r}
									aria-pressed={a.eigeneReaktion === r}
									aria-label="Reaktion {r}, {a.reaktionen[r]} bisher"
								>
									<span aria-hidden="true">{r} {a.reaktionen[r]}</span>
								</button>
							{/each}
						</form>
						{#if a.umfrage && !data.nurAnsehen}
							<form method="POST" action="?/umfrage" class="umfrage" {@attach sperreBeimSenden()}>
								<input type="hidden" name="id" value={a._id} />
								<fieldset>
									<legend>{a.umfrage.frage}</legend>
									{#each a.umfrage.ergebnis as o, i (i)}
										<label class="umfrage-option">
											<input type="radio" name="option" value={i} checked={a.eigeneStimme === i} />
											{o.option}
											<span class="leise">· {o.stimmen}</span>
										</label>
									{/each}
								</fieldset>
								<button class="btn btn-sekundaer">Antwort senden</button>
							</form>
						{/if}
					</article>
				{/each}
			</section>
		{/if}

		<!-- Paket 16 (B4): assignments of the team; only free places and the own sign-up are shown -->
		{#if data.einsaetze.length}
			<section class="karte" aria-labelledby="einsatz-titel">
				<h2 id="einsatz-titel" class="klein">Einsätze und Helfer</h2>
				{#each data.einsaetze as e (e._id)}
					<article class="einsatz" class:angefragt={e.angefragt}>
						<p class="label-klein ohne-abstand">
							{e.art} · {wochentagVon(e.datum)}, {datumKurz(e.datum)} · {e.von}–{e.bis}
						</p>
						<h3 class="ohne-abstand">{e.titel}</h3>
						{#if e.ort}<p class="ohne-abstand">Treffpunkt: {e.ort}</p>{/if}
						{#if e.hinweis}<p class="leise ohne-abstand">{e.hinweis}</p>{/if}
						<p class="ohne-abstand">
							{#if e.ich}
								<strong>Du hast zugesagt.</strong>
							{:else if e.angefragt}
								<strong>{data.team.trainer} fragt dich an.</strong> Der Platz ist für dich reserviert.
							{:else if e.frei > 0}
								{e.frei} von {e.plaetze} Plätzen frei
							{:else}
								Alle {e.plaetze} Plätze sind vergeben.
							{/if}
						</p>
						{#if !data.nurAnsehen && e.angefragt}
							<form method="POST" action="?/einsatz" class="zusage" {@attach sperreBeimSenden()}>
								<input type="hidden" name="id" value={e._id} />
								<button class="btn btn-primaer" name="wahl" value="zusagen">
									Ich übernehme das
								</button>
								<button class="btn btn-sekundaer" name="wahl" value="ablehnen"> Kann nicht </button>
							</form>
						{:else if !data.nurAnsehen && (e.ich || e.frei > 0)}
							<form method="POST" action="?/einsatz" {@attach sperreBeimSenden()}>
								<input type="hidden" name="id" value={e._id} />
								<button
									class="btn {e.ich ? 'btn-sekundaer' : 'btn-primaer'}"
									name="wahl"
									value={e.ich ? 'absagen' : 'zusagen'}
								>
									{e.ich ? 'Zusage zurückziehen' : 'Ich helfe mit'}
								</button>
							</form>
						{/if}
					</article>
				{/each}
			</section>
		{/if}

		{#if !data.ankuendigungen.length || !data.einsaetze.length}
			<!-- Paket 29: nothing new needs one line, not two empty cards -->
			<ul class="karte ruhig">
				{#if !data.ankuendigungen.length}
					<li>
						<Icon name="megafon" groesse={20} />
						<span>
							<strong>Ankündigungen:</strong>
							{data.team.trainer} hat noch nichts angekündigt.
						</span>
					</li>
				{/if}
				{#if !data.einsaetze.length}
					<li>
						<Icon name="team" groesse={20} />
						<span>
							<strong>Einsätze und Helfer:</strong> Im Moment sind keine Einsätze geplant.
						</span>
					</li>
				{/if}
			</ul>
		{/if}

		<section class="karte" aria-labelledby="feld-titel">
			<p class="label-klein">Unser System · allgemeine Grundordnung</p>
			<h2 id="feld-titel">4-3-3</h2>
			<Spielfeld
				namen={false}
				beschriftung="Positionen im 4-3-3"
				spots={SPOTS.map((s) => ({ ...s, eigene: data.markiert.includes(s.id) }))}
			/>
			<p class="ohne-abstand">
				Ballbesitz und Pressing: Torwart, Viererkette, drei im Zentrum, zwei Flügel und eine Spitze.
				{#if data.position}Deine Position ist hervorgehoben.{/if}
			</p>
			{#if data.position}
				<details class="rolle">
					<summary>Deine Rolle im 4-3-3 · {data.position.label}</summary>
					<p class="ohne-abstand">{data.position.rolle}</p>
					<p class="leise ohne-abstand klein-text">
						Allgemeiner Hinweis (Entwurf Co-Trainer). Was diese Woche gilt, steht im Schwerpunkt von
						{data.team.trainer}.
					</p>
				</details>
			{/if}
			<p class="leise ohne-abstand klein-text">
				Wer in einem Spiel wo spielt, zeigt die <a href="/team?bereich=spieltag#aufstellung-titel">
					Aufstellung am Spieltag
				</a>, sobald {data.team.trainer} sie veröffentlicht.
			</p>
		</section>

		{#if data.team.teamziel}
			<p class="teamziel"><strong>Teamziel:</strong> {data.team.teamziel}</p>
		{/if}
	{:else if data.bereich === 'spieltag'}
		{#if !t}
			<p class="karte leise ohne-abstand">Kein Spiel geplant.</p>
		{:else}
			<SpielPlakat
				spiel={t}
				titel="{t.ort === 'Heim' ? 'gegen' : 'bei'} {t.gegner}"
				countdown={t.countdown}
			>
				{#if t.zeit !== t.zeitOffiziell}
					<p class="ohne-abstand"><span class="chip">Zeit geändert</span></p>
				{/if}
				{#each t.aenderungen as aend, i (i)}
					<p class="warnung ohne-abstand">
						Änderung: {aend.alt} → {aend.neu} Uhr · {aend.grund}
					</p>
				{/each}
			</SpielPlakat>

			<section class="karte" aria-labelledby="aufgebot-titel">
				<h2 id="aufgebot-titel" class="klein">Aufgebot</h2>
				{#if !t.aufgebotVorhanden}
					<p class="ohne-abstand">
						{data.team.trainer} hat noch nicht aufgeboten. Antworten können nur aufgebotene Spieler.
					</p>
				{:else if !t.darfAntworten}
					<p class="ohne-abstand">Du bist für dieses Spiel nicht aufgeboten.</p>
				{:else}
					<p class="ohne-abstand"><strong>Du bist aufgeboten.</strong></p>
					{#if t.eigeneErneut}
						<p class="warnung ohne-abstand" role="status">
							Der Termin hat sich geändert. Bitte bestätige deine Antwort erneut.
						</p>
					{:else if !t.gelesen}
						<form method="POST" action="?/gelesen" {@attach sperreBeimSenden()}>
							<input type="hidden" name="terminId" value={t.terminId} />
							<button class="btn btn-sekundaer">Änderung gelesen</button>
						</form>
					{/if}
					{#if t.eigene && !t.eigeneErneut}{@render antwort(t.eigene)}{/if}
					<RueckmeldeFormular
						terminId={t.terminId}
						antworten={data.antworten}
						gruende={data.gruende}
						eigene={t.eigene}
						idPrefix="spiel"
					/>
					<p class="leise ohne-abstand klein-text">Vorschau: Verbindlich bleibt SpielerPlus.</p>
				{/if}
				{#if t.aufgebotVorhanden}
					<dl class="zahlen">
						{#each ZUSAMMEN as [id, text] (id)}
							<div>
								<dt>{text}</dt>
								<dd>{t.zusammenfassung[id]}</dd>
							</div>
						{/each}
					</dl>
				{/if}
			</section>

			{#if data.trainer && t.liste}
				<!-- only with a trainer session: names and reasons -->
				<section class="karte nur-trainer" aria-labelledby="trainer-liste-titel">
					<p class="label-klein">Nur für Trainer</p>
					<h2 id="trainer-liste-titel" class="klein">Rückmeldungen mit Grund</h2>
					<ul class="liste">
						{#each t.liste as r (r.spielerId)}
							<li>
								<strong>{r.name}</strong>: {data.antworten[r.antwort] ?? 'keine Antwort'}
								{#if r.uhrzeit}· ab {r.uhrzeit}{/if}
								{#if r.grundLabel}· {r.grundLabel}{/if}
							</li>
						{/each}
					</ul>
					{#if t.offenNamen?.length}
						<p class="ohne-abstand">Erinnern: {t.offenNamen.join(', ')}</p>
					{/if}
					<a class="btn btn-sekundaer" href="/trainer/team">Aufgebot und Aufstellung bearbeiten</a>
				</section>
			{/if}

			<section class="karte" aria-labelledby="aufstellung-titel">
				<h2 id="aufstellung-titel" class="klein">Aufstellung</h2>
				{#if !data.aufstellung}
					<p class="leise ohne-abstand">
						{data.team.trainer} hat die Aufstellung noch nicht veröffentlicht.
					</p>
				{:else}
					<p class="ohne-abstand">
						<strong>Formation:</strong>
						{data.aufstellung.formation} · von {data.team.trainer} veröffentlicht
					</p>
					<Spielfeld spots={data.aufstellung.spots} beschriftung="Aufstellung auf dem Feld" />
					{#each data.aufstellung.spots.filter((s) => s.eigene) as s (s.id)}
						<p class="eigene-aufgabe ohne-abstand">
							<strong>Du spielst {s.kurz}.</strong>
							{s.aufgabe ?? ''}
						</p>
					{/each}
					<details class="rolle">
						<summary>Alle Positionen als Liste</summary>
						<ul class="aufstellung">
							{#each data.aufstellung.spots as s (s.id)}
								<li>
									<span class="kurz">{s.kurz}</span>
									<span>
										{s.name ?? 'offen'}{#if s.eigene}&nbsp;(du){/if}
									</span>
									{#if s.aufgabe}<span class="leise aufgabe">{s.aufgabe}</span>{/if}
								</li>
							{/each}
						</ul>
					</details>
					{#if data.aufstellung.bank.length}
						<p class="ohne-abstand">
							<strong>Ersatzbank:</strong>
							{data.aufstellung.bank.join(', ')}
						</p>
					{/if}
					{#if data.aufstellung.hinweis}
						<p class="ohne-abstand"><strong>Taktik:</strong> {data.aufstellung.hinweis}</p>
					{/if}
				{/if}
			</section>
		{/if}
	{:else if data.bereich === 'kader'}
		<section class="karte" aria-labelledby="kader-titel">
			<h2 id="kader-titel" class="klein">Kader · {data.kader.length} Spieler</h2>
			<p class="leise ohne-abstand">
				Name und Figur, dazu nur, was jeder selbst freigibt. {DATENSCHUTZ_HINWEIS}
			</p>
			<ul class="liste kader">
				{#each data.kader as k (k._id)}
					<li class="kader-eintrag">
						<span class="kader-figur">
							<CharakterFigur
								figur={k.figur}
								kit={k.trikot}
								aura={k.aura}
								effekte={0}
								traege
								ansicht="bueste"
							/>
						</span>
						<span class="kader-text">
							<strong>{k.name}</strong>
							<!-- every released field, in the order of the settings (same as the profile preview) -->
							{#each FELDER as f (f.id)}
								{#if k[f.id]}
									<span class={f.id === 'position' ? 'leise' : 'kader-feld'}>
										<span class="sr-only">{f.name}: </span>{k[f.id]}
									</span>
								{/if}
							{/each}
						</span>
					</li>
				{/each}
			</ul>
		</section>
	{:else if data.bereich === 'statistik'}
		<section class="karte" aria-labelledby="stat-titel">
			<h2 id="stat-titel" class="klein">Spielstatistik</h2>
			{#if data.statistik.spiele === 0}
				<p class="ohne-abstand">
					Noch keine bestätigten Spielberichte. Die Statistik entsteht nur aus Berichten, die
					{data.team.trainer} bestätigt hat.
				</p>
			{:else}
				<dl class="zahlen">
					<div>
						<dt>Spiele</dt>
						<dd>{data.statistik.spiele}</dd>
					</div>
					<div>
						<dt>Tore</dt>
						<dd>{data.statistik.team.toreFuer}</dd>
					</div>
					<div>
						<dt>Gegentore</dt>
						<dd>{data.statistik.team.toreGegen}</dd>
					</div>
				</dl>
				<div class="torbalken" aria-hidden="true">
					<span style:flex-grow={data.statistik.team.toreFuer}></span>
					<span class="gegen" style:flex-grow={data.statistik.team.toreGegen}></span>
				</div>
				<p class="leise ohne-abstand klein-text">
					Basis: {data.statistik.spiele}
					{data.statistik.spiele === 1 ? 'bestätigtes Spiel' : 'bestätigte Spiele'}
				</p>
				{#if data.statistik.eigene}
					<h3>Deine Werte</h3>
					<dl class="zahlen">
						{#each [['Tore', data.statistik.eigene.tor], ['Assists', data.statistik.eigene.assist], ['Minuten', data.statistik.eigene.minuten]] as [name, wert] (name)}
							<div>
								<dt>{name}</dt>
								<dd>{wert}</dd>
							</div>
						{/each}
					</dl>
					<p class="leise ohne-abstand klein-text">
						{data.statistik.eigeneFrei
							? 'Das Team sieht deine Werte in der Tabelle.'
							: 'Nur du und die Trainer sehen deine Werte.'}
						<a href="/profil/sichtbarkeit">Sichtbarkeit ändern</a>
					</p>
				{/if}
				{#if data.statistik.spieler.length > 0}<h3>Team</h3>{/if}
				{#if data.statistik.spieler.length > 0}
					<div class="tabelle-rahmen">
						<table>
							<caption class="sr-only">
								Statistik pro Spieler aus bestätigten Spielberichten
							</caption>
							<thead>
								<tr>
									<th scope="col">Spieler</th>
									<th scope="col">Tore</th>
									<th scope="col">Assists</th>
									<th scope="col">Standards</th>
									<th scope="col">Defensiv</th>
									<th scope="col">Minuten</th>
								</tr>
							</thead>
							<tbody>
								{#each data.statistik.spieler as s (s.id)}
									<tr>
										<th scope="row">{s.name}</th>
										<td>{s.tor}</td>
										<td>{s.assist}</td>
										<td>{s.standard}</td>
										<td>{s.defensiv}</td>
										<td>{s.minuten}</td>
									</tr>
								{/each}
							</tbody>
						</table>
					</div>
				{/if}
				{#if data.statistik.verborgen > 0}
					<p class="leise ohne-abstand klein-text">
						{data.statistik.verborgen}
						{data.statistik.verborgen === 1 ? 'Spieler zeigt' : 'Spieler zeigen'} die eigene Statistik
						nicht im Team. Die Teamtore oben zählen trotzdem alle Spiele.
					</p>
				{/if}
			{/if}
			<p class="leise ohne-abstand klein-text">
				Die Auswertung entsteht automatisch aus den Spielberichten, die {data.team.trainer} bestätigt.
			</p>
			<p class="leise ohne-abstand klein-text">
				Davon getrennt: die freiwillige <a href="/team/rangliste">Rangliste der Woche</a>. Sie zählt
				nur Einheiten aus dem Wochenplan.
			</p>
		</section>
	{:else}
		<section class="karte" aria-labelledby="ovr-titel">
			<p class="label-klein">Simulation · Vorschlag</p>
			<h2 id="ovr-titel" class="klein">Team-OVR {data.teamOvr ?? '–'}</h2>
			<p class="leise ohne-abstand">
				Mittel der simulierten OVR aller Spieler aus den abgeschlossenen Wochen. Die Formel ist noch
				nicht vom Trainer bestätigt.
			</p>
		</section>

		{#if t}
			<section class="karte" aria-labelledby="mvp-titel">
				<p class="label-klein">Demo</p>
				<h2 id="mvp-titel" class="klein">Spieler des Spiels&nbsp;· {t.gegner}</h2>
				<p class="leise ohne-abstand">
					Anonym: Gespeichert wird nur, dass du abgestimmt hast, nicht für wen. Die Stimme von
					{data.team.trainer} zählt doppelt. Ergebnis erst ab {data.abstimmung.minimum} Spielerstimmen,
					keine Zwischenstände.
				</p>
				{#if data.abstimmung.gueltig}
					<p class="ohne-abstand">
						<strong>Gewählt:</strong>
						{data.abstimmung.gewinner.join(' und ')}
					</p>
				{:else}
					<p class="ohne-abstand">
						{data.abstimmung.spielerStimmen} von mindestens {data.abstimmung.minimum} Spielerstimmen.
					</p>
				{/if}
				{#if data.abstimmung.abgestimmt}
					<p class="ohne-abstand"><strong>Du hast abgestimmt.</strong></p>
				{:else if !data.nurAnsehen}
					<form method="POST" action="?/stimme" class="zeile-form" {@attach sperreBeimSenden()}>
						<input type="hidden" name="terminId" value={t.terminId} />
						<label for="mvp-wahl">Deine Stimme</label>
						<select id="mvp-wahl" name="fuer" required>
							<option value="">Bitte wählen</option>
							{#each data.abstimmung.kandidaten as k (k.id)}
								<option value={k.id}>{k.name}</option>
							{/each}
						</select>
						<button class="btn btn-sekundaer">Abstimmen</button>
					</form>
				{/if}
			</section>
		{/if}

		<section class="karte" aria-labelledby="anerk-titel">
			<h2 id="anerk-titel" class="klein">Anerkennung</h2>
			{#if !data.nurAnsehen}<form
					method="POST"
					action="?/anerkennung"
					class="zeile-form"
					{@attach sperreBeimSenden()}
				>
					<label for="anerk-an">An</label>
					<select id="anerk-an" name="an" required>
						<option value="">Mitspieler wählen</option>
						{#each data.mitspieler as m (m.id)}
							<option value={m.id}>{m.name}</option>
						{/each}
					</select>
					<label for="anerk-art">Wofür</label>
					<select id="anerk-art" name="art" required>
						{#each Object.entries(data.anerkennungArten) as [id, text] (id)}
							<option value={id}>{text}</option>
						{/each}
					</select>
					<button class="btn btn-sekundaer">Anerkennung senden</button>
				</form>{/if}
			{#if data.anerkennungen.length}
				<ul class="liste">
					{#each data.anerkennungen as a (a._id)}
						<li>
							<strong>{a.art}</strong> für {a.fuerMich ? 'dich' : a.an}
						</li>
					{/each}
				</ul>
			{:else}
				<p class="leise ohne-abstand">Noch keine Anerkennungen.</p>
			{/if}
		</section>

		<OptionZeile href="/kabine" titel="Kabine" text="Deine Trikots und Saisonpunkte" icon="pokal" />
	{/if}
</main>

<style>
	.ohne-abstand {
		margin: 0;
	}
	section.karte {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}
	section h2,
	.label-klein,
	h3 {
		margin: 0;
	}
	h2.klein {
		font-size: 1.2rem;
	}
	h3 {
		margin-top: 0.4rem;
		font-size: 1rem;
	}
	.klein-text {
		font-size: var(--schrift-klein);
	}
	.gespeichert {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.55rem 0.7rem;
		border-radius: var(--radius);
		background: var(--gruen-hell);
		color: var(--gruen);
	}
	.zwei-knoepfe {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 9rem), 1fr));
		gap: 0.5rem;
	}
	.ruhig {
		display: flex;
		flex-direction: column;
		gap: 0.7rem;
		margin: 0;
		list-style: none;
		color: var(--text-leise);
	}
	.ruhig li {
		display: flex;
		gap: 0.6rem;
	}
	.rolle summary {
		display: flex;
		align-items: center;
		min-height: 44px;
		color: var(--akzent-text);
		font-weight: 700;
		cursor: pointer;
	}
	.eigene-aufgabe {
		padding: 0.6rem 0.75rem;
		border-left: 3px solid var(--akzent-text);
		background: var(--blau-hell);
	}
	.teamziel {
		margin: 0;
		padding: var(--abstand-3) var(--abstand-4);
		background: var(--blau-hell);
		border-radius: var(--radius-gross);
	}
	.angefragt {
		padding: 0.75rem;
		border: 1px solid var(--eis) !important;
		border-radius: var(--radius);
		background: var(--flaeche-tief);
	}
	.zusage {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}
	.einsatz {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		padding: 0.6rem 0;
		border-top: 1px solid var(--rand-leicht);
	}
	.einsatz h3 {
		font-size: 1rem;
	}
	.ankuendigung {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
		padding: 0.6rem;
		border: 1px solid var(--rand-leicht);
		border-radius: var(--radius);
	}
	.reaktionen {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
	}
	.reaktion {
		min-width: 48px;
		min-height: 44px;
		border: 1px solid var(--rand);
		border-radius: var(--radius-rund);
		background: var(--flaeche-tief);
		color: var(--text);
		font: inherit;
		cursor: pointer;
	}
	.reaktion[aria-pressed='true'] {
		border-color: var(--kante);
		background: var(--blau-hell);
	}
	fieldset {
		margin: 0;
		padding: 0;
		border: 0;
		min-width: 0;
	}
	legend {
		font-weight: 800;
	}
	.umfrage {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}
	.umfrage-option {
		display: flex;
		align-items: center;
		gap: 0.45rem;
		min-height: 44px;
	}
	.warnung {
		color: var(--gelb);
		font-weight: 700;
	}
	.zahlen {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 6.5rem), 1fr));
		gap: 0.35rem;
		margin: 0;
	}
	.zahlen div {
		padding: 0.35rem 0.5rem;
		border: 1px solid var(--rand-leicht);
		border-radius: var(--radius-klein);
	}
	.zahlen dt {
		font-size: 0.75rem;
		color: var(--text-leise);
	}
	.zahlen dd {
		margin: 0;
		font-weight: 800;
		font-size: 1.15rem;
	}
	.torbalken {
		display: flex;
		gap: 3px;
		height: 10px;
		overflow: hidden;
		border-radius: var(--radius-rund);
	}
	.torbalken span {
		flex: 0 1 0;
		background: var(--eis);
	}
	.torbalken .gegen {
		background: var(--grau-status-hell);
	}
	.nur-trainer {
		border-color: var(--kante);
	}
	.liste,
	.aufstellung {
		margin: 0;
		padding: 0;
		list-style: none;
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
	}
	.aufstellung li {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0.2rem 0.5rem;
		padding: 0.35rem 0.5rem;
		border: 1px solid var(--rand-leicht);
		border-radius: var(--radius-klein);
	}
	.kurz {
		min-width: 2.2rem;
		font-weight: 800;
		color: var(--eis);
	}
	.aufgabe {
		flex-basis: 100%;
		font-size: 0.85rem;
	}
	.tabelle-rahmen {
		overflow-x: auto;
	}
	table {
		width: 100%;
		border-collapse: collapse;
		font-size: 0.88rem;
	}
	th,
	td {
		padding: 0.35rem 0.4rem;
		border-bottom: 1px solid var(--rand-leicht);
		text-align: left;
	}
	td {
		text-align: right;
	}
	.zeile-form {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}
	.zeile-form label {
		font-weight: 700;
	}
	select {
		min-height: 48px;
		padding: 0.5rem 0.6rem;
		border: 1px solid var(--rand);
		border-radius: var(--radius-klein);
		background: var(--weiss);
		color: var(--text);
		font: inherit;
	}
	/* Paket 13: roster card with the released fields of each player */
	.kader-eintrag {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}
	.kader-figur {
		flex: none;
		width: 48px;
		height: 48px;
		overflow: hidden;
		border-radius: 50%;
		background: var(--flaeche-tief);
	}
	.kader-text {
		display: flex;
		flex-direction: column;
		min-width: 0;
	}
	.kader-feld {
		font-size: var(--schrift-klein);
		color: var(--akzent-text);
	}
</style>
