<script>
	// Paket 13: the anime RPG player card (draft Profil.html: hero with name, title, OVR and rank, the
	// figure on the right, level bar and motto below). `karte` is built on the server; in the team view it
	// only contains the released fields, so this component shows whatever it gets and nothing more.
	import ArdorMarke from './ArdorMarke.svelte';
	import CharakterFigur from './CharakterFigur.svelte';
	import Vereinsabzeichen from './Vereinsabzeichen.svelte';
	import { rangVon } from '#lib/kabine.js';

	let { karte, level = null, effekte = 1, mitBasis = true } = $props();

	let farbe = $derived(karte.aura?.farbe ?? '#6eeaff');
	let rangKurz = $derived(karte.rang ? karte.rang.split(' · ')[0] : null);
	// Paket 29: the frame has the colour of the rank (only when the rank is released)
	let rahmen = $derived(rangVon(rangKurz)?.farbe ?? 'var(--rand)');
	// longest word of the name: the font size follows it, so that a name is not cut in the middle
	let laenge = $derived(Math.max(...karte.name.split(/[\s-]+/).map((w) => w.length), 1));
	let ovrZahl = $derived(karte.ovr ? karte.ovr.split(' ')[0] : null);
	let xpProzent = $derived(level?.naechstes ? level.prozent : 100);
</script>

<article
	class="profilkarte"
	style:--c={farbe}
	style:--r={rahmen}
	aria-label="Spielerkarte von {karte.name}"
>
	<div class="held">
		<div class="figur" aria-hidden="true">
			<CharakterFigur
				figur={karte.figur}
				kit={karte.figurKit ?? karte.trikot ?? 'E'}
				aura={{ haupt: karte.aura?.farbe, neben: karte.aura?.akzent }}
				{effekte}
			/>
		</div>
		<div class="text">
			<div class="marken"><ArdorMarke /><Vereinsabzeichen groesse={30} /></div>
			<p class="tag">{karte.position ?? 'FCWB 2A'}</p>
			<h2 style:--n={laenge}>{karte.name}</h2>
			{#if karte.titel}<strong class="titel">{karte.titel}</strong>{/if}
			<div class="werte">
				{#if ovrZahl}
					<div><b>{ovrZahl}</b><small>OVR · Simulation</small></div>
				{/if}
				{#if rangKurz}
					<div class="rang"><b>{rangKurz}</b><small>Rang</small></div>
				{/if}
			</div>
			{#if karte.faehigkeit}<p class="klein">Fähigkeit · {karte.faehigkeit}</p>{/if}
		</div>
	</div>
	{#if mitBasis}
		<div class="basis">
			{#if level}
				<div class="zeile">
					<b>Level {level.nr} · {level.name}</b>
					<small>
						{#if level.naechstes}{level.xp} / {level.naechstes.ab} XP{:else}{level.xp} XP{/if}
					</small>
				</div>
				<div class="spur" aria-hidden="true"><div style:width="{xpProzent}%"></div></div>
			{:else if karte.level}
				<p class="klein">{karte.level}</p>
			{/if}
			{#if karte.leitspruch}<p class="spruch">«{karte.leitspruch}»</p>{/if}
			{#if karte.trophaeen}<p class="klein">{karte.trophaeen}</p>{/if}
			{#if karte.statistik}<p class="klein">{karte.statistik}</p>{/if}
		</div>
	{/if}
</article>

<style>
	.profilkarte {
		color: var(--text-leise);
	}
	.held {
		container-type: inline-size;
		position: relative;
		overflow: hidden;
		display: flex;
		min-height: 300px;
		padding: 1rem;
		border: 2px solid var(--r);
		border-bottom: none;
		border-radius: 20px 20px 0 0;
		background:
			radial-gradient(
				circle at 78% 40%,
				color-mix(in srgb, var(--c) 22%, transparent),
				transparent 60%
			),
			linear-gradient(90deg, var(--hintergrund) 2%, var(--flaeche-tief) 55%, var(--blau-hell));
	}
	.profilkarte:not(:has(.basis)) .held {
		border-bottom: 2px solid var(--r);
		border-radius: 20px;
	}
	.figur {
		position: absolute;
		right: 0;
		top: 0;
		bottom: 0;
		width: 56%;
		mask-image: linear-gradient(90deg, transparent, #000 26%);
	}
	.text {
		position: relative;
		max-width: 56%;
		text-shadow: 0 2px 6px var(--hintergrund);
	}
	.marken {
		display: flex;
		align-items: center;
		gap: 0.6rem;
	}
	.tag {
		margin: 0.7rem 0 0;
		font:
			bold 0.7rem Arial,
			sans-serif;
		letter-spacing: 1.6px;
		text-transform: uppercase;
		color: var(--c);
	}
	h2 {
		margin: 0.3rem 0 0;
		font:
			italic 900 clamp(0.9rem, min(6vw, 74cqw / var(--n)), 1.9rem) / 1.05 Arial,
			sans-serif;
		letter-spacing: -1px;
		color: var(--text);
		overflow-wrap: anywhere;
	}
	.titel {
		display: block;
		margin-top: 0.2rem;
		font:
			italic 900 1rem Arial,
			sans-serif;
		color: #ffe096;
	}
	.werte {
		display: flex;
		align-items: center;
		gap: 0.65rem;
		margin-top: 0.9rem;
	}
	.werte b {
		font:
			italic 900 2.4rem/1 Arial,
			sans-serif;
		color: var(--text);
	}
	.werte small {
		display: block;
		font-size: 0.7rem;
		color: var(--text-leise);
	}
	.werte .rang {
		padding-left: 0.65rem;
		border-left: 1px solid #8795ac;
	}
	.werte .rang b {
		font-size: 1.7rem;
		color: #ffe096;
	}
	.klein {
		margin: 0.45rem 0 0;
		font-size: 0.82rem;
		color: var(--text-leise);
	}
	.basis {
		padding: 0.85rem 1rem;
		border: 2px solid var(--r);
		border-top: 1px solid var(--rand-leicht);
		border-radius: 0 0 18px 18px;
		background: var(--flaeche-tief);
	}
	.zeile {
		display: flex;
		justify-content: space-between;
		gap: 0.5rem;
		flex-wrap: wrap;
	}
	.zeile small {
		color: var(--text-leise);
	}
	.spur {
		height: 6px;
		margin-top: 0.4rem;
		border-radius: 5px;
		background: var(--blau-hell);
	}
	.spur div {
		height: 100%;
		border-radius: 5px;
		background: linear-gradient(90deg, var(--blau), var(--c));
	}
	.spruch {
		margin: 0.6rem 0 0;
		font-style: italic;
		color: #ffffff;
	}
</style>
