<script>
	// The player's anime figure (Paket 23), since Paket 24 a complete figure that really wears the kit:
	// koerper:  from the hair to the boots (Profil › Ganzkörper)
	// ganz:     hair to thighs (Kabine, reveal)
	// bueste:   head and chest for small cards
	// portrait: portrait only (choice of a figure), neutral shirt without any statement about the kit
	// All pictures are fictional and public (static/ardor24/, built by scripts/figuren-bauen.js): no photo,
	// no person. If one of them cannot be loaded, a neutral outline with the flat kit picture is shown.
	import { dev } from '$app/environment';
	import KitBild from './KitBild.svelte';
	import { figurVon } from '#lib/aussehen.js';
	import {
		AUSSCHNITT,
		EMBLEM,
		FIGUR_BREITE,
		FIGUR_HOEHE,
		FLUEGEL,
		KOEPFE,
		WAPPEN_LOKAL,
		figurBild,
		figurKitBild,
		figurWappen
	} from '#lib/kitBild.js';

	let {
		figur = 'f1',
		kit = 'E',
		ansicht = 'ganz', // 'koerper' | 'ganz' | 'bueste' | 'portrait'
		aura = null, // { haupt: '#hex', neben: '#hex' | null }
		effekte = 1, // 0 off, 1 subtle, 2 epic
		traege = false, // long lists: load the pictures only when they come into view
		beschreibung = '' // text alternative; empty = decorative
	} = $props();

	let nr = $derived(figurVon(figur)?.nr ?? 1);
	let fehltFuer = $state('');
	let schluessel = $derived(`${nr}-${kit}-${ansicht}`);
	let fehlt = $derived(fehltFuer === schluessel);
	const ausfall = () => (fehltFuer = schluessel);

	let a = $derived(AUSSCHNITT[ansicht] ?? AUSSCHNITT.ganz);
	let wappen = $derived(figurWappen(nr, kit));
	let wappenFehlt = $state(false);
	let original = $derived(dev && !wappenFehlt);
	let laden = $derived(traege ? 'lazy' : undefined);
</script>

{#snippet umriss()}
	<svg class="ersatz" viewBox="0 0 100 100" focusable="false" aria-hidden="true">
		<path d="M50 14c14 0 21 10 21 24S62 66 50 66 29 52 29 38s7-24 21-24Z" />
		<path d="M8 100c2-20 16-30 30-32h24c14 2 28 12 30 32Z" />
	</svg>
{/snippet}

<div
	class="figur {ansicht}"
	class:effekt-aus={effekte === 0}
	class:episch={effekte === 2}
	style:--a={aura?.haupt ?? '#72eaff'}
	style:--b={aura?.neben ?? aura?.haupt ?? '#3d8bff'}
	style:--b-h={a.b / a.h}
	data-figur="f{nr}"
	data-kit={ansicht === 'portrait' ? undefined : kit}
	role={beschreibung ? 'img' : undefined}
	aria-label={beschreibung || undefined}
	aria-hidden={beschreibung ? undefined : 'true'}
>
	{#if ansicht === 'portrait'}
		<div class="kachel">
			{#if fehlt}
				{@render umriss()}
			{:else}
				<img
					src={KOEPFE}
					alt=""
					decoding="async"
					loading={laden}
					style:left="{-100 * ((nr - 1) % 4)}%"
					style:top={nr > 4 ? '-100%' : '0%'}
					onerror={ausfall}
				/>
			{/if}
		</div>
	{:else}
		<div class="buehne">
			{#if effekte > 0}
				<span class="aura"></span>
				{#if effekte === 2}<span class="kreis"></span>{/if}
				{#if kit === 'SSS' && !fehlt}
					<img class="fluegel" src={FLUEGEL} alt="" decoding="async" loading={laden} />
				{/if}
			{/if}
			{#if fehlt}
				<div class="kopf-ersatz">{@render umriss()}</div>
				<div class="trikot"><KitBild {kit} /></div>
			{:else}
				<div
					class="koerperbild"
					style:left="{(-100 * a.x) / a.b}%"
					style:top="{(-100 * a.y) / a.h}%"
					style:width="{(100 * FIGUR_BREITE) / a.b}%"
					style:height="{(100 * FIGUR_HOEHE) / a.h}%"
				>
					<img class="person" src={figurBild(nr)} alt="" loading={laden} onerror={ausfall} />
					<img class="stoff" src={figurKitBild(nr, kit)} alt="" loading={laden} onerror={ausfall} />
					<img
						class="wappen"
						class:schild={original}
						src={original ? WAPPEN_LOKAL : EMBLEM}
						alt=""
						loading={laden}
						style:left="{wappen.x}%"
						style:top="{wappen.y}%"
						style:width="{wappen.w}%"
						onerror={() => (wappenFehlt = true)}
					/>
				</div>
			{/if}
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
	.ganz,
	.koerper {
		aspect-ratio: var(--b-h);
		max-width: 100%;
		margin: 0 auto;
	}
	.kachel {
		position: absolute;
		left: 50%;
		top: 0; /* wide places cut the shoulders, never the hair */
		width: max(100cqw, 100cqh);
		aspect-ratio: 1;
		overflow: hidden;
		transform: translateX(-50%);
		background: radial-gradient(circle at 50% 35%, #1d4f86, #081a36 75%);
	}
	.kachel img {
		position: absolute;
		width: 400%;
		height: 200%;
		max-width: none;
	}
	.buehne {
		position: absolute;
		left: 50%;
		bottom: 0;
		width: min(100cqw, 100cqh * var(--b-h));
		aspect-ratio: var(--b-h);
		transform: translateX(-50%);
	}
	.ganz .buehne {
		mask-image: linear-gradient(#000 88%, transparent);
	}
	.bueste .buehne {
		top: 0;
		bottom: auto;
		width: max(100cqw, 86cqh);
	}
	.koerperbild {
		position: absolute;
	}
	.koerperbild img {
		position: absolute;
		max-width: none;
	}
	.person,
	.stoff {
		inset: 0;
		width: 100%;
		height: 100%;
	}
	.koerperbild .wappen {
		height: auto;
		transform: translate(-50%, -50%);
		filter: drop-shadow(0 0 2px rgb(2 10 30 / 0.9));
	}
	/* the original picture has a white box around the shield: only the shield is shown */
	.koerperbild .schild {
		clip-path: polygon(
			50% 0.5%,
			72% 5%,
			92.5% 10%,
			92.5% 58%,
			83% 84%,
			50% 99.5%,
			17% 84%,
			7.5% 58%,
			7.5% 10%,
			28% 5%
		);
		filter: none;
	}
	/* energy wings of the SSS kit: light behind the shoulders, never part of the kit */
	.fluegel {
		position: absolute;
		left: 0;
		top: 12%;
		width: 100%;
		aspect-ratio: 1;
	}
	.koerper .fluegel {
		top: 7%;
	}
	.kopf-ersatz {
		position: absolute;
		left: 26%;
		top: 2%;
		width: 48%;
		aspect-ratio: 1;
	}
	.trikot {
		position: absolute;
		left: 0;
		top: 33%;
		width: 100%;
	}
	.koerper .trikot {
		top: 24%;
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
