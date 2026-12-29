<script>
	// Paket 25: ranking of the week. The team comes first, then the voluntary comparison. Every row looks
	// the same (no podium, no red, no last place); the place is text, never only a colour.
	import AppHeader from '#lib/components/AppHeader.svelte';
	import CharakterFigur from '#lib/components/CharakterFigur.svelte';
	import Kristall from '#lib/components/Kristall.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import { sperreBeimSenden } from '#lib/formular.js';
	import { einheitenText } from '#lib/rangliste.js';
	import { datumKurz } from '#lib/spielplan.js';

	let { data, form } = $props();
	const MELDUNG = {
		dabei: 'Du machst jetzt in der Rangliste mit.',
		aus: 'Du machst nicht mehr mit. Dein Eintrag ist weg.'
	};
</script>

<svelte:head>
	<title>Rangliste der Woche · FCWB Rückrunde</title>
</svelte:head>

{#if form?.fehler}
	<Meldung oben typ="fehler" text={form.fehler} />
{:else if data.meldung}
	<Meldung
		oben
		typ={data.dabei ? 'erfolg' : 'info'}
		text={MELDUNG[data.meldung]}
		rueckgaengigId="rangliste"
		rueckgaengigAction={data.dabei ? '?/aussteigen' : '?/mitmachen'}
		schliessenHref="/team/rangliste"
	/>
{/if}

<AppHeader
	titel="Rangliste der Woche"
	untertitel="{datumKurz(data.von)} bis {datumKurz(data.bis)}"
	zurueckHref="/team"
	zurueckText="Zum Team"
/>

{#snippet zeile(r)}
	<li class="rang" class:ich={r.ich}>
		<span class="platz"><span class="sr-only">Platz&nbsp;</span>{r.platz}</span>
		<span class="figur">
			<CharakterFigur
				figur={r.figur}
				kit={r.trikot}
				aura={r.aura}
				effekte={0}
				traege
				ansicht="bueste"
			/>
		</span>
		<span class="wer">
			<strong>{r.name}</strong>
			<span class="anzahl">{einheitenText(r.anzahl)}</span>
			{#if r.ich}<span class="du">Das bist du</span>{/if}
		</span>
	</li>
{/snippet}

<!-- Paket 28 (N3: «weiss nicht ganz was alles angezeigt wird»): what is shown and what never is -->
{#snippet sichtbar(titel)}
	<dl class="sichtbar">
		<dt>{titel}</dt>
		<dd>Name, Figur mit Trikot und Zahl deiner Einheiten. Nur, wenn du auf Platz 1 bis 3 bist.</dd>
		<dt>Das zeigt die Liste nie</dt>
		<dd>Ausgelassene Einheiten, Pausen, Gründe, Minuten und Plätze ab 4.</dd>
	</dl>
{/snippet}

<main class="inhalt">
	<section class="karte karte-akzent gemeinsam" aria-labelledby="ziel-titel">
		<p class="label-klein">Teamziel von {data.trainer}</p>
		<h2 id="ziel-titel">{data.teamziel}</h2>
		{#if data.zusammen > 0}
			<p class="summe">
				<Kristall groesse={44} />
				<span>
					<strong>{einheitenText(data.zusammen)}</strong> zusammen geschafft, von allen, die mitmachen.
				</span>
			</p>
		{/if}
	</section>

	<section class="karte" aria-labelledby="liste-titel">
		<h2 id="liste-titel" class="klein">Diese Woche vorne</h2>
		<!-- K2: the own choice comes before the places of the others -->
		<p class="status ohne-abstand">
			{#if data.dabei}
				<strong>Du machst mit.</strong> Andere sehen dich nur auf Platz 1 bis 3.
			{:else}
				<strong>Du machst nicht mit.</strong> Du bist für andere nicht sichtbar.
			{/if}
			<a href="#mit-titel">Ändern</a>
		</p>
		{#if data.oben.length > 0}
			<p class="ohne-abstand">Die Zahl zeigt geschaffte Einheiten aus dem eigenen Wochenplan.</p>
			<ol class="liste">
				{#each data.oben as r, i (i)}{@render zeile(r)}{/each}
			</ol>
			<p class="leise ohne-abstand klein-text">
				Gleich viele Einheiten ergeben den gleichen Platz. Angezeigt werden die Plätze 1 bis 3.
			</p>
		{:else}
			<p class="ohne-abstand">
				Noch ist niemand in der Liste. Sie füllt sich mit der ersten geschafften Einheit der Woche.
			</p>
		{/if}
		{#if data.eigene}
			<h3>Nur für dich sichtbar</h3>
			<ul class="liste">{@render zeile(data.eigene)}</ul>
		{:else if data.dabei && data.eigeneAnzahl === 0}
			<p class="ohne-abstand">
				Du machst mit. Du erscheinst in der Liste, sobald du diese Woche eine Einheit geschafft
				hast.
			</p>
		{/if}
	</section>

	<section class="karte" aria-labelledby="mit-titel">
		<h2 id="mit-titel" class="klein">
			{data.dabei ? 'Du machst mit' : 'Du machst nicht mit'}
		</h2>
		{#if data.dabei}
			<p class="ohne-abstand">
				Du kannst jederzeit aufhören.
				{#if data.seit}Eingeschaltet am {datumKurz(data.seit)}.{/if}
			</p>
			{@render sichtbar('Das sehen andere')}
			<form method="POST" action="?/aussteigen" {@attach sperreBeimSenden()}>
				<button class="btn btn-sekundaer">Nicht mehr mitmachen</button>
			</form>
		{:else}
			<p class="ohne-abstand">
				Dir fehlt dadurch nichts: XP, Saisonpunkte und Trikots bleiben gleich. Du kannst jederzeit
				mitmachen und wieder aufhören.
			</p>
			{@render sichtbar('Das sehen andere, wenn du mitmachst')}
			<form method="POST" action="?/mitmachen" {@attach sperreBeimSenden()}>
				<button class="btn btn-primaer">In der Rangliste mitmachen</button>
			</form>
		{/if}
		{#if data.demo}
			<p class="leise ohne-abstand klein-text">
				Du bist in deiner eigenen Demo. Dein Eintrag erscheint nur bei dir, nicht beim Team.
			</p>
		{/if}
		<p class="leise ohne-abstand klein-text">
			Prototyp ohne Passwort: Jede Person kann jeden Beispielspieler wählen und auch diese
			Einstellung ändern. Darum gibt es hier nur Beispieldaten.
		</p>
	</section>

	<section class="karte" aria-labelledby="regeln-titel">
		<h2 id="regeln-titel" class="klein">So wird gezählt</h2>
		<ul class="regeln">
			<li>Jede geschaffte Einheit aus deinem Wochenplan zählt 1, egal wie lange sie dauert.</li>
			<li>Hast du stattdessen eine andere Aktivität eingetragen, zählt sie gleich viel.</li>
			<li>
				Zusätzliches Training, das du selbst einträgst, zählt nicht. Mehr als dein Plan bringt
				keinen besseren Platz.
			</li>
			<li>Jeden Montag beginnt die Liste neu.</li>
			<li>
				Nicht jeder Plan hat gleich viele Einheiten. Ein Platz sagt deshalb nichts über deine
				Leistung.
			</li>
		</ul>
	</section>
</main>

<style>
	section.karte {
		display: flex;
		flex-direction: column;
		gap: 0.7rem;
	}
	section h2,
	section h3 {
		margin: 0;
	}
	h3 {
		font-size: 1rem;
	}
	.klein {
		font-size: 1.15rem;
	}
	.ohne-abstand,
	.label-klein {
		margin: 0;
	}
	.sichtbar {
		margin: 0;
	}
	.sichtbar dt {
		font-weight: 800;
	}
	.sichtbar dd {
		margin: 0.1rem 0 0.6rem;
	}
	.sichtbar dd:last-child {
		margin-bottom: 0;
	}
	.status a {
		display: flex;
		width: fit-content;
		align-items: center;
		min-height: 44px;
	}
	.klein-text {
		font-size: var(--schrift-klein);
	}
	.summe {
		display: flex;
		align-items: center;
		gap: 0.8rem;
		margin: 0;
	}
	.summe strong {
		display: block;
		font: var(--titel-schrift);
		font-size: 1.7rem;
		color: var(--eis);
	}
	.liste {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.rang {
		display: flex;
		align-items: center;
		gap: 0.7rem;
		padding: 0.5rem 0.75rem;
		border: 1px solid var(--rand-leicht);
		border-radius: var(--radius);
		background: var(--flaeche-tief);
	}
	.rang.ich {
		border-color: var(--eis);
		background: var(--blau-hell);
	}
	.platz {
		min-width: 1.6rem;
		font: var(--titel-schrift);
		font-size: 1.7rem;
		color: var(--eis);
	}
	.figur {
		position: relative;
		flex: none;
		width: 56px;
		height: 56px;
		overflow: hidden;
		border-radius: var(--radius-klein);
	}
	.wer {
		display: flex;
		flex: 1;
		flex-direction: column;
		min-width: 0;
		hyphens: auto;
		overflow-wrap: break-word;
	}
	.du {
		font-size: var(--schrift-klein);
	}
	.anzahl {
		font-weight: 700;
	}
	.regeln {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
		margin: 0;
		padding-left: 1.2rem;
	}
</style>
