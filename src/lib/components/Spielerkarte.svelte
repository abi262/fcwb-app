<script>
	// ARDOR XI (A3, design draft Paket 10 «Heute»): compact player card at the top of «Heute».
	// Name, title, OVR (simulation, marked as proposal), rank from the season points, level and XP,
	// Fictional portraits only.
	// Kept low on purpose: the next task below must stay on the first screen (P085-01).

	import { rahmenFarbe } from '#lib/ovr.js';
	import ArdorMarke from '#lib/components/ArdorMarke.svelte';
	import Icon from '#lib/components/Icon.svelte';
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

	let xpProzent = $derived(level?.naechstes ? level.prozent : 100);
</script>

<header
	class="spielerkarte"
	class:ruhig={effekte === 0}
	style:--rahmen={rahmenFarbe(rang?.id)}
	style:--aura={aura?.haupt ?? 'rgb(66 235 255)'}
>
	<div class="aura" aria-hidden="true"></div>
	<div class="oben">
		<p class="marke">
			<ArdorMarke />
			<span class="club">· FCWB 2a</span>{#if tag}<span class="tag">· {tag}</span>{/if}
		</p>
		<!-- Paket 29: compact, on the line of the logo; screen readers get the full name -->
		<a class="trainer" href={trainerHref} aria-label="Trainer-Bereich">
			<Icon name="taktik" groesse={18} /><span>Trainer</span>
		</a>
	</div>

	<div class="mitte">
		<div class="text">
			<h1>Hallo {name}</h1>
			{#if titel}<p class="titel">{titel}</p>{/if}
			<dl class="werte">
				{#if ovr}
					<div class="wert ovr">
						<dt>OVR <span class="vorschlag">Simulation</span></dt>
						<dd>{ovr.wert}</dd>
					</div>
				{/if}
				<div class="wert">
					<dt>Rang</dt>
					<dd>{rang.id}</dd>
				</div>
			</dl>
		</div>
		<div class="figur" aria-hidden="true">
			{#if figur}
				<CharakterFigur {figur} {kit} {aura} {effekte} ansicht="bueste" />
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
		<p class="ziel"><span class="leise">Dein persönlicher Fokus ·</span> {ziel}</p>
	{/if}
</header>

<style>
	@media (max-width: 460px) {
		.club {
			display: none;
		}
	}
	@media (max-width: 350px) {
		.tag {
			display: none;
		}
	}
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
			radial-gradient(
				circle at 85% 30%,
				color-mix(in srgb, var(--kante) 18%, transparent),
				transparent 55%
			),
			linear-gradient(160deg, var(--flaeche), var(--hintergrund) 85%);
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
		.spielerkarte:not(.ruhig) .aura {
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
	p,
	dl,
	dd {
		margin: 0;
	}
	.marke {
		display: flex;
		align-items: center;
		gap: 0.3rem;
		font-size: 0.72rem;
		font-weight: 800;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--eis);
	}
	.trainer {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		flex: none;
		min-height: 44px;
		padding: 0 var(--abstand-3);
		border: 1px solid rgb(255 255 255 / 0.55);
		border-radius: var(--radius-rund);
		background: color-mix(in srgb, var(--hintergrund) 35%, transparent);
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
		font-size: clamp(1.4rem, 6.6vw, 2.1rem);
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
		background: color-mix(in srgb, var(--hintergrund) 60%, transparent);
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
		position: absolute;
		right: -1rem;
		top: -0.25rem;
		bottom: -0.25rem;
		width: 50%;
		mask-image: linear-gradient(90deg, transparent, black 42%);
		pointer-events: none;
	}
	.mitte {
		isolation: isolate;
		min-height: 100px;
	}
	.mitte .text {
		position: relative;
		z-index: 1;
		flex: 0 1 68%;
		text-shadow: 0 2px 6px var(--hintergrund);
	}
	.kristallfigur {
		width: 100%;
		height: 100%;
		padding: 14px;
		fill: color-mix(in srgb, var(--kante) 18%, transparent);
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
	/* low phones: OVR and rank on one line, so both actions of the day stay above the navigation */
	@media (max-height: 700px) and (max-width: 520px) {
		.spielerkarte {
			padding-block: var(--abstand-2);
			gap: 0.25rem;
		}
		.marke {
			letter-spacing: 0.04em;
			white-space: nowrap;
		}
		.mitte .text {
			flex-basis: 78%;
		}
		.werte {
			gap: 0.3rem;
		}
		.wert {
			padding: 0.1rem 0.45rem;
		}
	}
</style>
