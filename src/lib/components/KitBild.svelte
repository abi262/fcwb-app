<script>
	// Paket 23: one kit as a picture with exactly one crest on the left chest. Public version: the ARDOR XI
	// emblem; only `npm run dev` on this computer tries the original club crest first (kitBild.js).
	// klein: 480 px copy for cards and lists, enough for the shown size.
	// gesperrt: darkened, but the design stays recognisable (Paket 29).
	import { dev } from '$app/environment';
	import { EMBLEM, WAPPEN_LOKAL, kitBildVon } from '#lib/kitBild.js';

	let { kit = 'E', gesperrt = false, traege = false, klein = false } = $props();

	let k = $derived(kitBildVon(kit));
	let wappenFehlt = $state(false);
	let original = $derived(dev && !wappenFehlt);
</script>

<span class="kit" class:gesperrt aria-hidden="true">
	<img
		class="stoff"
		src={klein ? k.klein : k.src}
		alt=""
		width={klein ? 480 : 640}
		height={klein ? 480 : 640}
		decoding="async"
		loading={traege ? 'lazy' : undefined}
	/>
	{#if !gesperrt}
		<img
			class="wappen"
			class:schild={original}
			src={original ? WAPPEN_LOKAL : EMBLEM}
			alt=""
			loading={traege ? 'lazy' : undefined}
			style:left="{k.wappen.x}%"
			style:top="{k.wappen.y}%"
			style:width="{k.wappen.w}%"
			onerror={() => (wappenFehlt = true)}
		/>
	{/if}
</span>

<style>
	.kit {
		position: relative;
		display: block;
		width: 100%;
		aspect-ratio: 1;
	}
	.stoff {
		display: block;
		width: 100%;
		height: 100%;
	}
	.wappen {
		position: absolute;
		height: auto;
		transform: translate(-50%, -50%);
		filter: drop-shadow(0 0 2px rgb(2 10 30 / 0.9)) drop-shadow(0 0 1px rgb(2 10 30 / 0.9));
	}
	/* the original picture has a white box around the shield: only the shield is shown */
	.schild {
		clip-path: polygon(
			50% 0.5%,
			72% 5%,
			92.5% 10%,
			92.5% 58%,
			90% 71%,
			83% 84%,
			72% 93.5%,
			50% 99.5%,
			28% 93.5%,
			17% 84%,
			10% 71%,
			7.5% 58%,
			7.5% 10%,
			28% 5%
		);
		filter: none;
	}
	.gesperrt .stoff {
		filter: brightness(0.42) saturate(0.6) drop-shadow(0 0 5px var(--rangfarbe, #72eaff));
	}
</style>
