<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import StatusBadge from '#lib/components/StatusBadge.svelte';
	import Wochenstand from '#lib/components/Wochenstand.svelte';
	import Wochenstreifen from '#lib/components/Wochenstreifen.svelte';
	import { sperreBeimSenden } from '#lib/formular.js';

	let { data, form } = $props();

	let a = $derived(data.auswahl ?? {});

	// Paket 29: forms only after a choice. The choice is part of the URL (works without JavaScript); an
	// error of a form keeps this form open.
	const WAHL = [
		{
			id: 'erstellen',
			titel: 'Training erstellen',
			text: 'Zusätzlich, nach Zeit und Ort',
			icon: 'plus'
		},
		{
			id: 'erfassen',
			titel: 'Aktivität erfassen',
			text: 'Schon trainiert? Eintragen',
			icon: 'haken'
		},
		{ id: 'bibliothek', titel: 'Übungsbibliothek', text: 'Anleitungen und Bilder', icon: 'buch' },
		{ id: 'challenges', titel: 'Challenges', text: 'Vorbereitet, noch nicht aktiv', icon: 'pokal' }
	];
	let wahl = $derived(form?.freiFehler ? 'erfassen' : form?.fehler ? 'erstellen' : data.wahl);
</script>

<svelte:head>
	<title>Training · FCWB Rückrunde</title>
</svelte:head>

{#if data.meldung}
	<Meldung oben text={data.meldung} schliessenHref="/training" />
{/if}

{#if form?.freiFehler}
	<Meldung oben typ="fehler" text={form.freiFehler} />
{/if}

{#if form?.fehler}
	<Meldung oben typ="fehler" text={form.fehler} />
{/if}

<AppHeader
	titel="Training"
	untertitel={data.nr ? `Saisonwoche ${data.nr} von 12` : 'Die Rückrunde beginnt am 18.01.2027'}
/>

<main class="inhalt">
	<!-- Paket 28: the own week first. Paket 29: progress above a compact strip, details on a tap -->
	<section class="karte karte-akzent" aria-labelledby="kalender-titel">
		<h2 id="kalender-titel">Diese Woche</h2>
		{#if data.stand.total > 0}
			<Wochenstand erledigt={data.stand.erledigt} total={data.stand.total} />
		{/if}
		<Wochenstreifen
			tage={data.streifen}
			details={data.tagesDetails}
			start={data.tagWahl}
			pfad="/training"
			titel="Dein Plan und die Termine des Teams"
			legende
		/>
		<details class="liste">
			<summary>Ganze Woche als Liste</summary>
			<ol class="kalender">
				{#each data.kalender as t (t.tag)}
					<li class="tag" class:heute={t.heute} aria-current={t.heute ? 'date' : undefined}>
						<p class="tag-name">
							{t.lang}{#if t.heute}<span class="chip zusatz">Heute</span>{/if}
						</p>
						{#if t.einheiten.length === 0 && !t.team && t.spiele.length === 0}
							<p class="leise ohne-abstand">Frei</p>
						{/if}
						<ul class="eintraege">
							{#each t.spiele as s (s.id)}
								<li class="eintrag spiel">
									<Icon name="spiel" groesse={18} />
									<span>
										<strong>{s.wettbewerb}</strong>
										{s.zeit} Uhr · {s.ort === 'Heim' ? 'gegen' : 'bei'}
										{s.gegner}
									</span>
								</li>
							{/each}
							{#if t.team}
								<li class="eintrag team">
									<Icon name="team" groesse={18} />
									<span><strong>Teamtraining</strong> {t.team.zeit} Uhr · {t.team.dauer} Min.</span>
								</li>
							{/if}
							{#each t.einheiten as e (e._id)}
								<li class="eintrag">
									<Icon name="training" groesse={18} />
									<a href={`/einheiten/${e._id}`}>
										{e.titel}
										<span class="leise">
											· {e.dauer} Min.{#if e.freiwillig}&nbsp;· freiwillig{/if}
										</span>
									</a>
									<StatusBadge status={e.status} />
								</li>
							{/each}
						</ul>
					</li>
				{/each}
			</ol>
			<p class="leise ohne-abstand klein">
				Eine offene Einheit kannst du öffnen und dann verschieben, kürzen, ersetzen oder auslassen.
			</p>
		</details>
	</section>

	<!-- season journey: point in the season of the whole team, not the own performance -->
	<section class="karte reise" aria-labelledby="reise-titel">
		<div class="reise-bild" aria-hidden="true">
			<img src="/ardor23/saisonreise.webp" alt="" width="900" height="1600" loading="lazy" />
		</div>
		<div class="reise-text">
			<p class="label-klein ohne-abstand">
				Saisonreise des Teams{#if data.etappe}&nbsp;· Etappe {data.etappe.nr} von 12{/if}
			</p>
			{#if data.etappe}
				<h2 id="reise-titel">{data.etappe.name}</h2>
				<p class="leise ohne-abstand">{data.etappe.label} · {data.etappe.zeitraum}</p>
			{:else}
				<h2 id="reise-titel">12 Etappen ab 18.01.2027</h2>
				<p class="leise ohne-abstand">Vorschau: Etappe 1 «{data.naechsteEtappe.name}»</p>
			{/if}
			<ol class="punkte" aria-hidden="true">
				{#each Array.from({ length: 12 }, (_, i) => i + 1) as n (n)}
					<li class:war={data.nr && n < data.nr} class:jetzt={n === data.nr}></li>
				{/each}
			</ol>
			{#if data.etappe?.spiele?.length}
				<p class="ohne-abstand klein">
					Spiel dieser Etappe: {data.etappe.spiele.map((s) => `${s.datum} ${s.gegner}`).join(', ')}
				</p>
			{/if}
			<p class="leise ohne-abstand klein">
				Sie zeigt, wo die Saison steht. Deine eigene Entwicklung siehst du im Profil.
			</p>
			<a class="btn btn-sekundaer" href="/training/saisonreise">Saisonreise öffnen</a>
		</div>
	</section>

	<section aria-labelledby="mehr-titel" class="mehr">
		<h2 id="mehr-titel">Mehr trainieren</h2>
		<p class="leise ohne-abstand klein">
			Dein <strong>Wochenplan</strong> zählt für dein Wochenziel. Ein
			<strong>erstelltes Training</strong>
			machst du zusätzlich und freiwillig. Eine <strong>Aktivität</strong> hast du schon hinter dir.
		</p>
		<ul class="wahl">
			{#each WAHL as w (w.id)}
				<li>
					<a
						class="wahlkarte"
						class:aktiv={wahl === w.id}
						href={w.id === 'bibliothek' ? '/uebungen' : `/training?wahl=${w.id}#${w.id}`}
						aria-current={wahl === w.id ? 'true' : undefined}
					>
						<Icon name={w.icon} groesse={24} />
						<strong>{w.titel}</strong>
						<span class="leise">{w.text}</span>
					</a>
				</li>
			{/each}
		</ul>
	</section>

	{#if wahl === 'erfassen'}
		<section class="karte" id="erfassen" aria-labelledby="frei-titel">
			<h2 id="frei-titel">Frei trainiert?</h2>
			<p class="leise ohne-abstand">
				Ohne Plan trainiert: trage die echten Minuten ein. Freiwillig, 1 Minute = 1 XP (höchstens
				90).
			</p>
			<form method="POST" action="?/frei" class="generator" {@attach sperreBeimSenden()}>
				<label>
					Was hast du trainiert?
					<select name="art">
						{#each Object.entries(data.optionen.kategorien) as [id, text] (id)}
							<option value={id}>{text}</option>
						{/each}
					</select>
				</label>
				<label>
					Minuten
					<input
						name="minuten"
						type="number"
						inputmode="numeric"
						min="5"
						max="90"
						required
						aria-invalid={form?.freiFehler ? 'true' : undefined}
						aria-describedby={form?.freiFehler ? 'frei-fehler' : undefined}
					/>
				</label>
				{#if form?.freiFehler}<p class="fehler" id="frei-fehler">{form.freiFehler}</p>{/if}
				<button class="btn btn-sekundaer">Heute eintragen</button>
			</form>
		</section>
	{:else if wahl === 'erstellen'}
		<section class="karte" id="erstellen" aria-labelledby="generator-titel">
			<h2 id="generator-titel">Training zusammenstellen</h2>
			<p class="leise ohne-abstand">
				Für {data.position || 'deine Position'}. Das Ergebnis ist freiwillig und zählt nicht für
				dein Wochenziel. Vor einem Spiel schlägt die App nur Erholung vor.
			</p>
			<form method="GET" class="generator">
				<input type="hidden" name="wahl" value="erstellen" />
				<label>
					Schwerpunkt
					<select name="kategorie" value={a.kategorie ?? 'antritt'}>
						{#each Object.entries(data.optionen.kategorien) as [id, text] (id)}
							<option value={id}>{text}</option>
						{/each}
					</select>
				</label>
				<label>
					Dauer
					<select name="dauer" value={String(a.dauer ?? 20)}>
						{#each data.optionen.dauern as d (d)}
							<option value={String(d)}>{d} Min.</option>
						{/each}
					</select>
				</label>
				<label>
					Ort
					<select name="ort" value={a.ort ?? 'zuhause'}>
						{#each Object.entries(data.optionen.orte) as [id, text] (id)}
							<option value={id}>{text}</option>
						{/each}
					</select>
				</label>
				<label>
					Material
					<select name="material" value={a.material ?? 'mit'}>
						<option value="mit">Mit Material</option>
						<option value="ohne">Ohne Geräte</option>
					</select>
				</label>
				<label>
					Tag
					<select name="tag" value={a.tag ?? data.heute}>
						{#each data.optionen.tage as tag (tag)}
							<option value={tag}>{tag}{tag === data.heute ? ' (heute)' : ''}</option>
						{/each}
					</select>
				</label>
				<button class="btn btn-sekundaer">Vorschlag zeigen</button>
			</form>

			{#if data.vorschlag}
				<div class="vorschlag" role="status">
					{#if data.vorschlag.uebung}
						<p class="label-klein">
							{data.vorschlag.modus === 'erholung' ? 'Nur Erholung' : 'Vorschlag'} · {data.vorschlag
								.dauer} Min.
						</p>
						<h3>{data.vorschlag.uebung.name}</h3>
						<p class="ohne-abstand">{data.vorschlag.uebung.ziel}</p>
						<p class="leise ohne-abstand">Material: {data.vorschlag.uebung.material}</p>
						<p class="leise ohne-abstand">{data.vorschlag.grund}</p>
						<form method="POST" action="?/eintragen" {@attach sperreBeimSenden()}>
							{#each Object.entries(a) as [k, v] (k)}
								{#if k !== 'position'}<input type="hidden" name={k} value={v} />{/if}
							{/each}
							<button class="btn btn-primaer">Als freiwillige Einheit eintragen</button>
						</form>
					{:else}
						<p class="ohne-abstand"><strong>{data.vorschlag.grund}</strong></p>
					{/if}
				</div>
			{/if}
		</section>
	{:else if wahl === 'challenges'}
		<section class="karte" id="challenges" aria-labelledby="challenge-titel">
			<h2 id="challenge-titel">Challenges</h2>
			<p class="leise ohne-abstand">
				Vorbereitet: Challenges sind ein Teil der Einheit, kein Zusatztraining, und bringen keine
				Punkte.
			</p>
			<ul class="challenges">
				<li><strong>Boss-Challenge</strong> · am Ende einer Etappe, vom Trainer freigegeben</li>
				<li><strong>Team-Challenge</strong> · gemeinsames Ziel im Teamtraining</li>
				<li>
					<strong>Positions-Challenge</strong> · eine Aufgabe für {data.position ||
						'deine Position'}
				</li>
				<li>
					<strong>Duell</strong> · nur mit gegenseitiger Zustimmung. In der Studienversion noch nicht
					aktiv.
				</li>
			</ul>
			<button type="button" class="btn btn-sekundaer" disabled aria-describedby="duell-hinweis">
				Duell anfragen
			</button>
			<p id="duell-hinweis" class="leise ohne-abstand klein">
				Noch nicht verfügbar: Duelle brauchen persönliche Zugänge und die Zustimmung beider Spieler.
			</p>
		</section>
	{/if}
</main>

<style>
	.liste summary {
		display: flex;
		align-items: center;
		min-height: 44px;
		color: var(--akzent-text);
		font-weight: 700;
		cursor: pointer;
	}
	.mehr {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
	}
	.wahl {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.6rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.wahlkarte {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		height: 100%;
		min-height: 104px;
		padding: 0.8rem;
		border: 1px solid var(--rand-leicht);
		border-radius: var(--radius-gross);
		background: var(--karte-verlauf);
		color: var(--text);
		text-decoration: none;
		overflow-wrap: break-word;
		hyphens: auto;
	}
	.wahlkarte :global(svg) {
		color: var(--eis);
	}
	.wahlkarte .leise {
		font-size: var(--schrift-klein);
		line-height: 1.3;
	}
	.wahlkarte.aktiv {
		border-color: var(--eis);
		background: var(--blau-hell);
	}
	@media (hover: hover) {
		.wahlkarte:hover {
			border-color: var(--eis);
		}
	}
	.ohne-abstand {
		margin: 0;
	}
	.klein {
		font-size: var(--schrift-klein);
	}
	section.karte {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
	}
	section h2 {
		margin: 0;
		font-size: 1.25rem;
	}
	.reise {
		padding: 0;
		overflow: hidden;
	}
	.reise-bild {
		position: relative;
		height: 150px;
	}
	.reise-bild img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 50% 14%;
		mask-image: linear-gradient(#000 55%, transparent);
	}
	.reise-text {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		margin-top: -1.6rem;
		padding: 0 var(--abstand-4) var(--abstand-4);
		position: relative;
	}
	.punkte {
		display: grid;
		grid-template-columns: repeat(12, 1fr);
		gap: 4px;
		margin: 0.1rem 0;
		padding: 0;
		list-style: none;
	}
	.punkte li {
		height: 7px;
		border-radius: 4px;
		background: var(--hintergrund);
	}
	.punkte .war {
		background: var(--blau);
	}
	.punkte .jetzt {
		background: var(--eis);
		box-shadow: 0 0 8px var(--eis);
	}
	.kalender,
	.eintraege,
	.challenges {
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.kalender {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}
	.tag {
		padding: 0.5rem 0.6rem;
		border: 1px solid var(--rand-leicht);
		border-radius: var(--radius);
		background: var(--flaeche-tief);
	}
	.tag.heute {
		border-color: var(--eis);
		background: var(--blau-hell);
	}
	.tag-name {
		margin: 0 0 0.2rem;
		font-weight: 800;
	}
	.eintraege {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}
	.eintrag {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.4rem;
		color: var(--akzent-text);
	}
	.eintrag span,
	.eintrag a {
		color: var(--text);
		min-width: 0;
		flex: 1 1 10em;
	}
	.eintrag a {
		display: inline-flex;
		flex-wrap: wrap;
		align-items: center;
		min-height: 44px;
		color: var(--akzent-text);
		font-weight: 700;
	}
	.spiel {
		color: var(--eis);
	}
	.generator {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 9.5rem), 1fr));
		gap: 0.6rem;
		align-items: end;
	}
	.generator label {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
		font-weight: 700;
		min-width: 0;
	}
	.generator .btn,
	.fehler {
		grid-column: 1 / -1;
	}
	.fehler {
		margin: 0;
		color: var(--rot);
		font-size: var(--schrift-klein);
	}
	select,
	input {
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
	.vorschlag {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
		padding: 0.75rem;
		border: 1px solid var(--kante);
		border-radius: var(--radius);
		background: color-mix(in srgb, var(--hintergrund) 55%, transparent);
	}
	.vorschlag .label-klein,
	.vorschlag h3 {
		margin: 0;
	}
	.challenges {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}
	.btn:disabled {
		opacity: 0.6;
		cursor: not-allowed;
	}
</style>
