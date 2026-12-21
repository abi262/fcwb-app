<script>
	// Neutral club badge (decision of the project owner, 21.12.2026): the club president agreed orally to
	// the crest IN THE APP, but whether this covers a public repository and public builds is not settled.
	// Until it is, the crest stays local (static/lokal/fcwb/vereinswappen.png, never in git or a build)
	// and public builds show this own drawing: a plain shield in blue and white with the letters «FCWB»,
	// no element of the real crest. Only `npm run dev` on this computer tries the local crest first.
	// Decorative: the text next to it names the club.
	import { dev } from '$app/environment';

	let { groesse = 40 } = $props();
	let wappenFehlt = $state(false);
	const uid = $props.id();
</script>

{#if dev && !wappenFehlt}
	<img
		class="abzeichen"
		src="/lokal/fcwb/vereinswappen.png"
		alt=""
		width={groesse}
		height={groesse}
		onerror={() => (wappenFehlt = true)}
	/>
{:else}
	<svg
		class="abzeichen"
		viewBox="0 0 40 44"
		width={groesse}
		height={groesse * 1.1}
		aria-hidden="true"
		focusable="false"
	>
		<defs>
			<clipPath id="schild-{uid}">
				<path d="M20 1.5 L37 6 V21 C37 32 29 39 20 42.5 C11 39 3 32 3 21 V6 Z" />
			</clipPath>
		</defs>
		<g clip-path="url(#schild-{uid})">
			<rect width="40" height="44" fill="#1a56dc" />
			<rect x="13" width="5" height="44" fill="#ffffff" opacity="0.92" />
			<rect x="22" width="5" height="44" fill="#ffffff" opacity="0.92" />
			<rect y="16" width="40" height="13" fill="#0b2a6b" />
		</g>
		<path
			d="M20 1.5 L37 6 V21 C37 32 29 39 20 42.5 C11 39 3 32 3 21 V6 Z"
			fill="none"
			stroke="#ffffff"
			stroke-width="1.6"
		/>
		<text
			x="20"
			y="25.6"
			text-anchor="middle"
			font-family="Arial, sans-serif"
			font-size="8.4"
			font-weight="900"
			letter-spacing="0.4"
			fill="#ffffff"
		>
			FCWB
		</text>
	</svg>
{/if}

<style>
	.abzeichen {
		flex: none;
		display: block;
		height: auto;
	}
</style>
