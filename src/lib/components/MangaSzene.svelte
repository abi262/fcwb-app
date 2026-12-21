<script>
	// Paket 14: manga panel of «Das Erwachen» (draft Erwachen.html: cover and three story panels).
	// The drawn manga picture of the draft is LOCAL only (static/lokal/ardor/erwachen-manga.png, never in
	// git or a build). Without it the public version shows a drawn SVG scene: floodlight in the rain,
	// the tunnel, the pitch – with the player's own figure. Always decorative.
	import { onMount } from 'svelte';
	import { dev } from '$app/environment';
	import CharakterFigur from './CharakterFigur.svelte';

	let { art = 'cover', panel = 0, figur = 'f1', kit = 'E', farbe = '#6eeaff' } = $props();

	const BILD = '/lokal/ardor/erwachen-manga.png';
	const uid = $props.id();
	let bildDa = $state(false);
	onMount(() => {
		if (!dev) return;
		const b = new Image();
		b.onload = () => (bildDa = b.naturalWidth > 0);
		b.src = BILD;
	});
	const regen = Array.from({ length: 34 }, (_, i) => [
		(i * 53) % 400,
		(i * 97) % 260,
		14 + (i % 4) * 6
	]);
</script>

<div
	class="manga {art}"
	class:mit-bild={bildDa}
	style:--bild={bildDa ? `url(${BILD})` : null}
	style:--pos="center {panel * 50}%"
	style:--farbe={farbe}
	aria-hidden="true"
>
	{#if !bildDa && art === 'cover'}<CharakterFigur
			{figur}
			ansicht="portrait"
			effekte={0}
		/>{:else if !bildDa}
		<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" focusable="false">
			<defs>
				<linearGradient id="{uid}-himmel" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stop-color="#0b2350" />
					<stop offset="1" stop-color="#030812" />
				</linearGradient>
				<linearGradient id="{uid}-strahl" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stop-color="#e9f8ff" stop-opacity="0.55" />
					<stop offset="1" stop-color="#e9f8ff" stop-opacity="0" />
				</linearGradient>
			</defs>
			<rect width="400" height="260" fill="url(#{uid}-himmel)" />
			{#if panel === 1}
				<!-- the tunnel: arches towards the light -->
				{#each [0, 1, 2, 3] as i (i)}
					<path
						d="M{60 + i * 30} 260 V{110 + i * 18} Q200 {20 + i * 26} {340 - i * 30} {110 +
							i * 18} V260"
						fill="none"
						stroke="#1d3a66"
						stroke-width={6 - i}
					/>
				{/each}
				<ellipse cx="200" cy="170" rx="60" ry="80" fill="url(#{uid}-strahl)" />
			{:else}
				<!-- floodlights and beams -->
				{#each [60, 340] as x (x)}
					<path d="M{x - 4} 260 L{x - 2} 40 h4 L{x + 4} 260Z" fill="#132a4d" />
					<rect x={x - 18} y="28" width="36" height="16" rx="3" fill="#dff5ff" />
					<polygon
						points="{x - 18},44 {x + 18},44 {x < 200 ? 330 : 190},260 {x < 200 ? 210 : 70},260"
						fill="url(#{uid}-strahl)"
					/>
				{/each}
				{#if panel === 2}
					<path d="M0 230 Q200 190 400 230" stroke="#2a5d8f" stroke-width="2" fill="none" />
					<circle cx="300" cy="236" r="9" fill="#f4f8ff" />
				{/if}
			{/if}
			<g stroke="#9fd8ff" stroke-width="1.2" opacity="0.35">
				{#each regen as [x, y, l] (`${x}-${y}`)}
					<path d="M{x} {y} l-4 {l}" />
				{/each}
			</g>
		</svg>
		<div class="figur" class:augen={art === 'strip'}>
			<CharakterFigur
				ansicht={art === 'strip' ? 'portrait' : 'ganz'}
				{figur}
				{kit}
				aura={{ haupt: farbe, neben: null }}
				effekte={1}
			/>
		</div>
	{/if}
</div>

<style>
	.manga {
		position: relative;
		overflow: hidden;
		height: clamp(210px, 43dvh, 420px);
		margin: 0 calc(-1 * var(--abstand-4)) var(--abstand-3);
		background: #030812;
		mask-image: linear-gradient(black 75%, transparent);
	}
	.mit-bild {
		background: var(--bild) center / cover;
	}
	.cover {
		height: clamp(260px, 55dvh, 510px);
		margin-bottom: -44px;
	}
	.cover.mit-bild {
		background-position: center 48%;
	}
	.strip {
		height: clamp(110px, 20dvh, 180px);
		margin: var(--abstand-3) 0;
		border-radius: 14px;
		mask-image: none;
		border: 1px solid #294764;
	}
	.strip.mit-bild {
		background-size: 100% 300%;
		background-position: var(--pos);
	}
	svg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}
	.figur {
		position: absolute;
		left: 50%;
		bottom: 0;
		width: 46%;
		max-width: 220px;
		height: 92%;
		transform: translateX(-50%);
	}
	.strip .figur {
		height: 150%;
		bottom: -60%;
	}
	.strip .figur.augen {
		inset: 0;
		width: 100%;
		height: 100%;
		mask-image: linear-gradient(115deg, transparent 2%, black 22%, black 76%, transparent 97%);
		transform: translateY(10%) scale(1.3);
	}
</style>
