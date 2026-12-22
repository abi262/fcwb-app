<script>
	// Paket 23: the player's anime figure. It replaces the geometric SVG figure of Pakete 13–15.
	// ganz:     head of the chosen figure in the kit that is really worn (never a wrong standard kit)
	// bueste:   the same, cut to head and chest for small cards
	// portrait: portrait only (choice of a figure), without any statement about the kit
	// All pictures are fictional and public (static/ardor17/, static/ardor23/): no photo, no person.
	// If the head cannot be loaded, a neutral outline is drawn instead and the kit stays visible.
	import KitBild from './KitBild.svelte';
	import { figurVon } from '#lib/aussehen.js';
	import { BUEHNE, KOEPFE, nacken } from '#lib/kitBild.js';

	let {
		figur = 'f1',
		kit = 'E',
		ansicht = 'ganz', // 'ganz' | 'bueste' | 'portrait'
		aura = null, // { haupt: '#hex', neben: '#hex' | null }
		effekte = 1, // 0 off, 1 subtle, 2 epic
		beschreibung = '' // text alternative; empty = decorative
	} = $props();

	let nr = $derived(figurVon(figur)?.nr ?? 1);
	let kopfFehlt = $state(false);
	const PORTRAITS = '/ardor17/portraits.webp';
</script>

{#snippet kopf(src)}
	{#if kopfFehlt}
		<svg class="ersatz" viewBox="0 0 100 100" focusable="false" aria-hidden="true">
			<path d="M50 14c14 0 21 10 21 24S62 66 50 66 29 52 29 38s7-24 21-24Z" />
			<path d="M8 100c2-20 16-30 30-32h24c14 2 28 12 30 32Z" />
		</svg>
	{:else}
		<img
			{src}
			alt=""
			decoding="async"
			style:left="{-100 * ((nr - 1) % 4)}%"
			style:top={nr > 4 ? '-100%' : '0%'}
			onerror={() => (kopfFehlt = true)}
		/>
	{/if}
{/snippet}

<div
	class="figur {ansicht}"
	class:effekt-aus={effekte === 0}
	class:episch={effekte === 2}
	style:--a={aura?.haupt ?? '#72eaff'}
	style:--b={aura?.neben ?? aura?.haupt ?? '#3d8bff'}
	data-figur="f{nr}"
	data-kit={ansicht === 'portrait' ? undefined : kit}
	role={beschreibung ? 'img' : undefined}
	aria-label={beschreibung || undefined}
	aria-hidden={beschreibung ? undefined : 'true'}
>
	{#if ansicht === 'portrait'}
		<div class="kachel">{@render kopf(PORTRAITS)}</div>
	{:else}
		<div class="buehne">
			{#if effekte > 0}
				<span class="aura"></span>
				{#if effekte === 2}<span class="kreis"></span>{/if}
			{/if}
			<span class="nacken" style:top="{BUEHNE.kitOben}%" style:clip-path={nacken(kit)}></span>
			<div
				class="kopf"
				style:left="{BUEHNE.kopf.links}%"
				style:top="{BUEHNE.kopf.oben}%"
				style:width="{BUEHNE.kopf.breite}%"
			>
				{@render kopf(KOEPFE)}
			</div>
			<div class="trikot" style:top="{BUEHNE.kitOben}%"><KitBild {kit} offen /></div>
		</div>
	{/if}
</div>

<style>
	.figur {
		container-type: size;
		position: relative;
		width: 100%;
		height: 100%;
		overflow: hidden;
	}
	/* parents without a fixed height: the figure keeps its own proportions */
	.ganz {
		aspect-ratio: 9 / 11;
		max-width: 100%;
		margin: 0 auto;
	}
	.kachel {
		position: absolute;
		left: 50%;
		top: 50%;
		width: max(100cqw, 100cqh);
		aspect-ratio: 1;
		overflow: hidden;
		transform: translate(-50%, -50%);
	}
	.buehne {
		position: absolute;
		left: 50%;
		bottom: 0;
		width: min(100cqw, 100cqh * 9 / 11);
		aspect-ratio: 9 / 11;
		transform: translateX(-50%);
		mask-image: linear-gradient(#000 88%, transparent);
	}
	.bueste .buehne {
		top: 0;
		bottom: auto;
		width: max(100cqw, 86cqh);
		mask-image: none;
	}
	.kopf {
		position: absolute;
		aspect-ratio: 1;
		overflow: hidden;
	}
	.kopf img,
	.kachel img {
		position: absolute;
		width: 400%;
		height: 200%;
		max-width: none;
	}
	/* dark inside of the collar behind the neck */
	.nacken {
		position: absolute;
		left: 0;
		width: 100%;
		aspect-ratio: 1;
		background: #0a1428;
	}
	.trikot {
		position: absolute;
		left: 0;
		width: 100%;
	}
	.ersatz {
		width: 100%;
		height: 100%;
		fill: #17345e;
		stroke: var(--a);
		stroke-width: 1.4;
	}
	.aura,
	.kreis {
		position: absolute;
		inset: 4% -4% 10%;
		border-radius: 50%;
	}
	.aura {
		background: radial-gradient(
			closest-side,
			color-mix(in srgb, var(--a) 46%, transparent),
			color-mix(in srgb, var(--b) 18%, transparent) 62%,
			transparent
		);
	}
	.kreis {
		inset: 12% 6% auto;
		aspect-ratio: 1;
		border: 2px dashed color-mix(in srgb, var(--b) 70%, transparent);
		box-shadow: 0 0 24px color-mix(in srgb, var(--a) 50%, transparent);
	}
	@media (prefers-reduced-motion: no-preference) {
		:global(.app:not(.ohne-bewegung)) .aura {
			animation: atmen 5s ease-in-out infinite alternate;
		}
		:global(.app:not(.ohne-bewegung)) .kreis {
			animation: drehen 40s linear infinite;
		}
	}
	@keyframes atmen {
		to {
			opacity: 0.65;
			transform: scale(1.05);
		}
	}
	@keyframes drehen {
		to {
			transform: rotate(360deg);
		}
	}
</style>
