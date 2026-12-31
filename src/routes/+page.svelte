<script>
	import Wochenstand from '#lib/components/Wochenstand.svelte';
	import EinheitKarte from '#lib/components/EinheitKarte.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import Belohnung from '#lib/components/Belohnung.svelte';
	import Wochenabschluss from '#lib/components/Wochenabschluss.svelte';
	import NaechsteBelohnung from '#lib/components/NaechsteBelohnung.svelte';
	import OptionZeile from '#lib/components/OptionZeile.svelte';
	import Begriffe from '#lib/components/Begriffe.svelte';
	import NaechsteAufgabe from '#lib/components/NaechsteAufgabe.svelte';
	import Spielerkarte from '#lib/components/Spielerkarte.svelte';
	import TagesKarte from '#lib/components/TagesKarte.svelte';
	import Wochenstreifen from '#lib/components/Wochenstreifen.svelte';
	import { sperreBeimSenden } from '#lib/formular.js';
	import { STATUS, zaehltAlsErledigt } from '#lib/status.js';

	let { data, form } = $props();

	// Voluntary units (second unit, game weeks; Paket 08) are not part of the weekly target
	let pflicht = $derived(data.einheiten.filter((e) => !e.freiwillig));
	// "Ersetzt" (own activity) counts like "erledigt"; "ausgelassen" never counts
	let anzahlErledigt = $derived(pflicht.filter((e) => zaehltAlsErledigt(e.status)).length);
	let keineOffen = $derived(pflicht.length > 0 && !pflicht.some((e) => e.status === STATUS.OFFEN));
	// Praise only if everything was really done; skipped units do not count as done
	let alleErledigt = $derived(pflicht.length > 0 && anzahlErledigt === pflicht.length);

	let planText = $derived(
		!data.plan
			? ''
			: data.plan.phase
				? `Dein Trainingsplan: Woche ${data.plan.nr} von ${data.plan.wochen} · ${data.plan.phase}`
				: data.plan.nr < 1
					? 'Trainingsplan startet bald'
					: 'Trainingsplan abgeschlossen'
	);
	let serieText = $derived(
		data.serie.wochen === 0
			? 'Serie beginnt mit deiner nächsten aktiven Woche'
			: `Serie: ${data.serie.wochen} ${data.serie.wochen === 1 ? 'Woche' : 'Wochen'}`
	);

	// KE-1: why a unit is missing this week and what the player can do (reason from planLuecken)
	const LUECKE = {
		zeit: {
			titel: 'Für deine Zeit pro Einheit fehlt diese Woche eine passende Übung.',
			rat: (trainer) =>
				`Du kannst mehr Zeit in der Spielerkarte wählen, ${trainer} um eine kürzere Übung bitten`,
			href: '/profil/karte',
			knopf: 'Zeit in der Spielerkarte ändern'
		},
		ort: {
			titel: 'Für deinen Trainingsort fehlt diese Woche eine passende Übung.',
			rat: (trainer) =>
				`Du kannst einen weiteren Ort wählen, ${trainer} um eine andere Übung bitten`,
			href: '/profil?bearbeiten=1#trainingsprofil',
			knopf: 'Trainingsort ändern'
		},
		plan: {
			titel: 'In deinem Plan fehlt diese Woche eine passende Übung.',
			rat: (trainer) => `Du kannst ${trainer} um eine andere Übung bitten`
		}
	};
</script>

<svelte:head>
	<title>Heute · FCWB Rückrunde</title>
</svelte:head>

<!-- P1 (#53): every message is the first element of the page and stays visible while scrolling.
     Below the list it was up to 1682 px outside the screen of a phone (360 × 740). -->
{#if form?.fehler}
	<Meldung oben typ="fehler" text={form.fehler} />
{:else if data.meldung}
	<!-- the question about the exercise only if the planned exercise was really done -->
	<Meldung
		oben
		typ={data.meldung.typ}
		text={data.meldung.text}
		rueckgaengigId={data.meldung.rueckgaengig ? data.meldung.einheitId : null}
		schliessenHref="/"
		linkHref={data.meldung.art === 'erledigt'
			? `/einheiten/${data.meldung.einheitId}#feedback`
			: null}
		linkText="Wie war die Übung? Feedback geben"
	/>
{:else if data.profilMeldung}
	<Meldung oben typ="erfolg" text={data.profilMeldung} schliessenHref="/" />
{:else if data.missionMeldung}
	<Meldung oben typ="erfolg" text={data.missionMeldung} schliessenHref="/" />
{/if}

<!-- ARDOR XI (A3, design draft Paket 10): player card instead of the blue header -->
<Spielerkarte
	name={data.spieler.name}
	titel={data.karte.titel}
	ovr={data.karte.ovr}
	rang={data.karte.rang}
	level={data.level}
	ziel={data.karte.ziel}
	tag={data.tagLang}
	figur={data.karte.figur}
	kit={data.karte.kit}
	aura={data.karte.aura}
	effekte={data.karte.effekte}
/>

<!-- Paket 29, order decided by the project owner: 1 player card, 2 training of today, 3 week and
     progress, 4 next reward, 5 voluntary mission. Everything else is one line at the end. -->
<main class="inhalt">
	<!-- Paket 08: the next task on the first screen -->
	<!-- exactly one main task: the next unit, or the situation of the day (rest, team, game, pause) -->
	{#snippet hauptaufgabe()}
		{#if data.lage.art === 'training' && data.naechste}
			<NaechsteAufgabe
				einheit={data.naechste}
				position={data.position}
				heute={data.heute}
				woche={data.teamwocheNr}
				tipp={data.spieler.fokus?.tipp ?? ''}
				trainer={data.team.trainer}
				zielHinweis={data.zielHinweis ?? ''}
			/>
		{:else}
			<TagesKarte lage={data.lage} trainer={data.team.trainer} />
		{/if}
	{/snippet}

	{#if data.belohnung}
		<!-- directly below the message about the finished unit -->
		<Belohnung belohnung={data.belohnung} />
	{/if}

	{#if data.willkommen}
		<!-- F-B1: what the app is for and where to start. K1 (AI browser check, 28.12.2026): only one short
		     text above the task, so both actions stay in the first view; the rest follows below the card -->
		<section class="willkommen" aria-labelledby="willkommen-titel">
			<h2 id="willkommen-titel" class="sr-only">Willkommen bei ARDOR XI</h2>
			<p>Dein Training für die Winterpause. Beginne mit der Karte hier darunter.</p>
			{@render hauptaufgabe()}
			<div class="willkommen-aktionen">
				<form method="POST" action="?/willkommenAusblenden" {@attach sperreBeimSenden()}>
					<button class="btn btn-sekundaer" type="submit">Verstanden</button>
				</form>
				<a href="/hilfe">Wo finde ich was?</a>
			</div>
		</section>
	{:else}
		{@render hauptaufgabe()}
	{/if}

	{#each data.anfragen as a (a._id)}
		<a class="karte-hinweis" href="/team#einsatz-titel">
			{data.team.trainer} fragt dich an: <strong>{a.titel}</strong> · {a.wann}
		</a>
	{/each}
	{#if data.einfuehrung}
		<a class="karte-hinweis" href="/einfuehrung">
			Einführung fortsetzen (Schritt {data.einfuehrung.nr} von {data.einfuehrung.anzahl})
		</a>
	{/if}

	<div class="karte woche">
		{#if planText}<p class="plan">{planText}</p>{/if}
		<!-- only voluntary units (game week): the week hint instead of "0 von 0" -->
		{#if pflicht.length > 0 || data.einheiten.length === 0}
			<Wochenstand erledigt={anzahlErledigt} total={pflicht.length} />
		{:else if data.plan?.hinweis}
			<p class="wochen-hinweis">{data.plan.hinweis}</p>
		{/if}
		<!-- no stand text here: the Wochenstand above already says «x von n» (no duplicate) -->
		<Wochenstreifen tage={data.streifen} details={data.tagesDetails} start={data.tagWahl} />
	</div>

	<section aria-labelledby="einheiten-titel">
		<h2 id="einheiten-titel">Deine Einheiten diese Woche</h2>
		{#if data.einheiten.length === 0}
			<p class="leise">
				Für diese Woche sind noch keine Einheiten geplant. Sobald dein Trainer welche erfasst oder
				dir einen Trainingsplan gibt, erscheinen sie hier.
			</p>
		{:else}
			<ul class="karten-liste">
				{#each data.einheiten as einheit (einheit._id)}
					<li>
						<EinheitKarte
							{einheit}
							istNaechste={einheit._id === data.naechsteId}
							heute={data.heute}
							frisch={!!data.belohnung && data.meldung?.einheitId === einheit._id}
						/>
					</li>
				{/each}
			</ul>
		{/if}
		{#if data.plan?.luecken}
			<!-- Paket 08: nothing in the library fits: a clear choice, no dead end. KE-1: with the real reason -->
			{@const luecke = LUECKE[data.plan.lueckenGrund] ?? LUECKE.plan}
			<div class="karte luecke" role="status">
				<p class="ohne-abstand"><strong>{luecke.titel}</strong></p>
				<p class="leise ohne-abstand">
					{luecke.rat(data.team.trainer)} oder einfach mit dem Team trainieren. Es entsteht kein Nachholdruck.
				</p>
				{#if luecke.href}
					<a class="btn btn-sekundaer" href={luecke.href}>{luecke.knopf}</a>
				{/if}
			</div>
		{/if}
		{#if alleErledigt}
			<p class="alles-erledigt">Stark! Du hast alle Einheiten dieser Woche erledigt.</p>
		{:else if keineOffen}
			<p class="keine-offen">Für diese Woche ist keine Einheit mehr offen.</p>
		{/if}
	</section>

	<NaechsteBelohnung kabine={data.kabine} />
	{#if data.mission}
		<!-- voluntary extra mission (proposal): private tick, 0 XP, 0 season points -->
		<section class="karte mission" aria-labelledby="mission-titel">
			<p class="label-klein">Zusatzmission · freiwillig</p>
			<h2 id="mission-titel" class="klein-titel">{data.mission.titel}</h2>
			<p class="ohne-abstand">{data.mission.text}</p>
			<form method="POST" action="?/mission" {@attach sperreBeimSenden()}>
				<input type="hidden" name="erledigt" value={data.missionErledigt ? 'nein' : 'ja'} />
				<button class="btn btn-sekundaer" aria-pressed={data.missionErledigt}>
					{data.missionErledigt ? 'Abgehakt · wieder öffnen' : 'Abhaken'}
				</button>
			</form>
			<p class="leise ohne-abstand klein">
				Vorschlag: Die Mission bringt keine XP, keine Saisonpunkte und verändert den OVR nicht. Nur
				du siehst sie.
			</p>
		</section>
	{/if}
	{#if data.wochenabschluss}
		<Wochenabschluss woche={data.wochenabschluss} />
	{/if}

	<nav class="weiteres" aria-label="Mehr zu deiner Woche">
		{#if data.teamwoche}
			<OptionZeile
				href="/team"
				icon="taktik"
				titel={data.teamwoche.schwerpunkt}
				text={`Teamwoche ${data.teamwoche.nr} · ${data.system} und deine Rolle`}
			/>
		{:else if data.teamwocheNr}
			<p class="leise ohne-abstand">
				Teamwoche {data.teamwocheNr}: {data.team.trainer} hat den Schwerpunkt noch nicht freigegeben.
			</p>
		{/if}
		<OptionZeile
			href="/fortschritt"
			icon="verlauf"
			titel="Mein Fortschritt und Abzeichen"
			text={`Diese Woche +${data.xpWoche} XP · ${serieText}`}
		/>
	</nav>

	{#if data.erwachen}
		<!-- Paket 14: quiet, dismissable invitation below the tasks; skipping it has no disadvantage -->
		<section class="karte erwachen" aria-labelledby="erwachen-titel">
			<p class="label-klein">ARDOR XI · Freiwillig</p>
			<h2 id="erwachen-titel" class="klein-titel">Dein Erwachen</h2>
			<p class="ohne-abstand">{data.erwachen.text}</p>
			<div class="erwachen-aktionen">
				<a class="btn btn-sekundaer" href="/erwachen">{data.erwachen.knopf}</a>
				<form method="POST" action="?/erwachenAusblenden" {@attach sperreBeimSenden()}>
					<button class="btn-link" type="submit">Nicht mehr anzeigen</button>
				</form>
			</div>
		</section>
	{/if}

	{#if !data.spieler.karte}
		<!-- Player card (README 4.1.11): optional, a quiet hint until it is saved -->
		<a class="karte-hinweis" href="/profil/karte">Spielerkarte ergänzen (freiwillig, 2 Min.)</a>
	{/if}

	<p class="teamziel"><strong>Teamziel:</strong> {data.team.teamziel}</p>

	<Begriffe />

	<footer class="fuss">
		<a href="/hilfe">Wo finde ich was?</a>
		<a href="/profil">Mein Profil</a>
		{#if data.spieler.demo}
			<a href="/demo">Meine Demo</a>
		{/if}
		<a href="/wer-bist-du">Nicht {data.spieler.name}? Spieler wechseln</a>
	</footer>
</main>

<style>
	.woche,
	.weiteres {
		display: flex;
		flex-direction: column;
		gap: var(--abstand-3);
	}
	.plan {
		margin: 0;
		color: var(--akzent-text);
		font-weight: 800;
	}
	.erwachen {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}
	.erwachen-aktionen {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem 1rem;
	}
	.btn-link {
		min-height: 44px;
		padding: 0;
		border: 0;
		background: none;
		color: var(--akzent-text);
		font: inherit;
		text-decoration: underline;
		cursor: pointer;
	}
	.karten-liste {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}
	.keine-offen {
		margin: 0.75rem 0 0;
		color: var(--text-leise);
	}
	.alles-erledigt {
		margin: 0.75rem 0 0;
		color: var(--gruen);
		font-weight: 600;
	}
	.luecke {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		margin-top: 0.75rem;
	}
	.ohne-abstand {
		margin: 0;
	}
	.mission {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}
	.mission .label-klein,
	.klein-titel {
		margin: 0;
	}
	.klein-titel {
		font-size: 1.2rem;
	}
	.klein {
		font-size: var(--schrift-klein);
	}
	.wochen-hinweis {
		margin: 0;
		color: var(--akzent-text);
		font-weight: 600;
	}
	.karte-hinweis {
		display: flex;
		align-items: center;
		min-height: 44px;
		font-weight: 600;
	}
	.willkommen {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}
	.willkommen > p {
		margin: 0;
		font-size: var(--schrift-klein);
		line-height: 1.35;
	}
	.willkommen-aktionen {
		display: flex;
		align-items: center;
		gap: var(--abstand-4);
	}
	.willkommen-aktionen a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
	}
	.teamziel {
		margin: 0;
		padding: var(--abstand-3) var(--abstand-4);
		background: var(--blau-hell);
		border-radius: var(--radius-gross);
		font-size: 0.95rem;
	}
	.fuss {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		column-gap: 0.5rem;
		font-size: 0.9rem;
		padding-top: 0.5rem;
	}
	.fuss a {
		/* touch target at least 44 px high (was about 41 px) */
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		padding: 0 0.6rem;
	}
</style>
