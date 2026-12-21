<script>
	// Paket 18: full-body anime illustration of one of the 8 freely chosen looks (f1–f4 top row, f5–f8
	// bottom row of /ardor17/kader.webp). Illustration only: every figure wears the blue base kit, so the
	// real equipment (rank kit, goalkeeper colours, aura) stays visible elsewhere via CharakterFigur.
	// If the picture is missing or fails to load, the dynamic vector figure is shown instead; the
	// remaining props (kit, aura, pose, effekte) are passed on to that fallback. `nurVektor` forces the
	// drawing (goalkeepers: their base kit is black, the illustration would show wrong colours).
	import { figurVon } from '#lib/aussehen.js';
	import CharakterFigur from './CharakterFigur.svelte';

	let {
		figur,
		beschreibung = 'Illustration deiner Figur im blauen Basistrikot',
		nurVektor = false,
		...ersatz
	} = $props();

	let nr = $derived(figurVon(figur)?.nr ?? 0);
	let fehlt = $state(false);
	let bild = $derived(!nurVektor && !fehlt && nr >= 1 && nr <= 8);
</script>

<div
	class="motiv"
	role="img"
	aria-label={beschreibung}
	data-figur={nr >= 1 && nr <= 8 ? `f${nr}` : 'ersatz'}
	data-quelle={bild ? 'illustration' : 'vektor'}
>
	{#if bild}
		<img
			src="/ardor17/kader.webp"
			alt=""
			decoding="async"
			onerror={() => (fehlt = true)}
			style:left="{-100 * ((nr - 1) % 4)}%"
			style:top={nr > 4 ? '-100%' : '0%'}
		/>
	{:else}
		<CharakterFigur {figur} effekte={0} {...ersatz} />
	{/if}
</div>

<style>
	.motiv {
		position: relative;
		aspect-ratio: 1 / 2;
		height: 100%;
		max-width: 100%;
		margin: auto;
		overflow: hidden;
		pointer-events: none;
	}
	/* the sheet has a light painted background: frame it as an ice-blue card and darken the edges
	   towards night blue so it sits calmly on the dark design (also hides small edge artefacts) */
	.motiv[data-quelle='illustration'] {
		border: 1px solid rgb(112 235 255 / 0.45);
		border-radius: 14px;
		box-shadow: 0 0 22px rgb(61 139 255 / 0.35);
	}
	.motiv[data-quelle='illustration']::after {
		content: '';
		position: absolute;
		inset: 0;
		border-radius: inherit;
		background:
			linear-gradient(
				90deg,
				rgb(6 14 32 / 0.75),
				transparent 16%,
				transparent 84%,
				rgb(6 14 32 / 0.75)
			),
			linear-gradient(rgb(6 14 32 / 0.45), transparent 10%, transparent 92%, rgb(6 14 32 / 0.55));
	}
	.motiv img {
		position: absolute;
		width: 400%;
		height: 200%;
		max-width: none;
		object-fit: fill;
	}
</style>
