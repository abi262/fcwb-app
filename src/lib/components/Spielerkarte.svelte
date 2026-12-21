<script>
	// ARDOR XI (A3, design draft Paket 10 «Heute»): compact player card at the top of «Heute».
	// Name, title, OVR (simulation, marked as proposal), rank from the season points, level and XP,
	// the private goal (only the player's own card) and a figure. The figure picture is local only
	// (static/lokal/, never in git, decision 21.12.2026); without it a drawn crystal figure is shown.
	// Kept low on purpose: the next task below must stay on the first screen (P085-01).
	import { onMount } from 'svelte';
	import { rahmenFarbe } from '#lib/ovr.js';
	import CharakterFigur from '#lib/components/CharakterFigur.svelte';

	let {
		name,
		titel = '',
		ovr = null,
		rang,
		level,
		ziel = '',
		tag = '',
		trainerHref = '/trainer',
		// Pakete 13–15: drawn figure in the worn kit with the aura (fallback when no local picture exists)
		figur = null,
		kit = 'E',
		aura = null,
		effekte = 1
	} = $props();

	let bild = $state(null);
	let bildFehlt = $state(false);
	// the picture may already have failed before hydration: check once after mounting
	onMount(() => {
		if (bild && bild.complete && bild.naturalWidth === 0) bildFehlt = true;
	});

	let xpProzent = $derived(level?.naechstes ? level.prozent : 100);
</script>

<header
	class="spielerkarte"
	style:--rahmen={rahmenFarbe(rang?.id)}
	style:--aura={aura?.haupt ?? 'rgb(66 235 255)'}
>
	<div class="aura" aria-hidden="true"></div>
	<div class="oben">
		<p class="marke">
			ARDOR XI · FCWB 2a{#if tag}&nbsp;· {tag}{/if}
		</p>
		<a class="trainer" href={trainerHref}>Trainer-Bereich</a>
	</div>

	<div class="mitte">
		<div class="text">
			<h1>Hallo {name}</h1>
			{#if titel}<p class="titel">{titel}</p>{/if}
			<dl class="werte">
				{#if ovr}
					<div class="wert ovr">
						<dt>OVR <span class="vorschlag">Vorschlag</span></dt>
						<dd>{ovr.wert}</dd>
					</div>
				{/if}
				<div class="wert">
					<dt>Rang</dt>
					<dd>{rang.id}</dd>
				</div>
				<div class="wert">
					<dt>Level</dt>
					<dd>{level.nr}</dd>
				</div>
			</dl>
		</div>
		<div class="figur" aria-hidden="true">
			{#if !bildFehlt}
				<img
					bind:this={bild}
					src="/lokal/spieler.png"
					alt=""
					width="120"
					height="120"
					onerror={() => (bildFehlt = true)}
				/>
			{:else if figur}
				<CharakterFigur {figur} {kit} {aura} {effekte} ansicht="portrait" />
			{:else}
				<svg viewBox="0 0 60 60" class="kristallfigur" focusable="false">
					<path d="M30 4l14 20-14 32-14-32z" />
					<path d="M16 24h28M30 4v52" />
				</svg>
			{/if}
		</div>
	</div>

	<div class="xp">
		<span>Level {level.nr} · {level.name}</span>
		<span class="xp-zahl">
			{#if level.naechstes}{level.xp} / {level.naechstes.ab} XP{:else}{level.xp} XP{/if}
		</span>
	</div>
	<div class="balken" aria-hidden="true"><i style:width="{xpProzent}%"></i></div>
	{#if ziel}
		<p class="ziel"><span class="leise">Ziel ·</span> {ziel}</p>
	{/if}
</header>

<style>
	.spielerkarte {
		position: relative;
		overflow: hidden;
		max-width: 520px;
		margin: 0 auto;
		padding: var(--abstand-3) var(--abstand-4) var(--abstand-3);
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		background:
			radial-gradient(circle at 85% 30%, rgb(72 217 255 / 0.18), transparent 55%),
			linear-gradient(160deg, #0d2a5c, #070f20 85%);
		border-bottom: 2px solid var(--rahmen);
	}
	@media (min-width: 521px) {
		.spielerkarte {
			margin-top: var(--abstand-3);
			border: 1px solid var(--rahmen);
			border-radius: var(--radius-gross);
		}
	}
	.aura {
		position: absolute;
		inset: auto -30% -60% 30%;
		height: 120%;
		background: radial-gradient(
			circle,
			color-mix(in srgb, var(--aura) 14%, transparent),
			transparent 60%
		);
		pointer-events: none;
	}
	@media (prefers-reduced-motion: no-preference) {
		.aura {
			animation: pulsieren 6s ease-in-out infinite alternate;
		}
	}
	@keyframes pulsieren {
		to {
			opacity: 0.55;
			transform: scale(1.08);
		}
	}
	.oben,
	.mitte,
	.xp {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
	}
	.oben {
		flex-wrap: wrap;
	}
	p,
	dl,
	dd {
		margin: 0;
	}
	.marke {
		font-size: 0.72rem;
		font-weight: 800;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--eis);
	}
	.trainer {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		padding: 0 var(--abstand-3);
		border: 1px solid rgb(255 255 255 / 0.55);
		border-radius: var(--radius-rund);
		background: rgb(7 15 32 / 0.35);
		color: var(--auf-farbe);
		font-size: 0.88rem;
		font-weight: 700;
		text-decoration: none;
	}
	.mitte {
		align-items: flex-end;
	}
	.text {
		min-width: 0;
		flex: 1;
	}
	h1 {
		font-size: clamp(1.6rem, 8vw, 2.1rem);
		text-shadow: 0 2px 18px rgb(0 0 0 / 0.4);
	}
	.titel {
		color: var(--akzent-text);
		font-weight: 800;
		font-style: italic;
	}
	.werte {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		margin-top: 0.3rem;
	}
	.wert {
		display: flex;
		align-items: baseline;
		gap: 0.3rem;
		padding: 0.15rem 0.55rem;
		border: 1px solid var(--rand);
		border-radius: var(--radius-klein);
		background: rgb(7 15 32 / 0.6);
	}
	.wert dt {
		font-size: 0.7rem;
		font-weight: 800;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--text-leise);
	}
	.wert dd {
		font: var(--titel-schrift);
		font-size: 1.3rem;
	}
	.ovr {
		border-color: var(--rahmen);
	}
	.vorschlag {
		margin-left: 0.15rem;
		padding: 0 0.25rem;
		border-radius: 4px;
		background: var(--blau-hell);
		color: var(--eis);
		letter-spacing: 0.02em;
		text-transform: none;
	}
	.figur {
		flex: none;
		width: 96px;
		height: 96px;
		border-radius: 50%;
		border: 2px solid var(--rahmen);
		box-shadow: 0 0 22px rgb(72 217 255 / 0.25);
		overflow: hidden;
		background: radial-gradient(circle, #123a74, #070f20);
	}
	.figur img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 70% 20%;
	}
	.kristallfigur {
		width: 100%;
		height: 100%;
		padding: 14px;
		fill: rgb(107 235 255 / 0.18);
		stroke: var(--eis);
		stroke-width: 1.6;
		stroke-linejoin: round;
	}
	.xp {
		font-size: 0.85rem;
		font-weight: 700;
		flex-wrap: wrap;
	}
	.xp-zahl {
		color: var(--text-leise);
	}
	.balken {
		position: relative;
	}
	.ziel {
		position: relative;
		font-size: 0.9rem;
		font-weight: 700;
	}
</style>
