<script>
	// Pakete 13–15: the player's character as a drawn anime-style SVG figure (full body or portrait).
	// Public study version: no photo and no personalised picture; skin tone and hair come from the chosen
	// figure (aussehen.js), the kit from the worn stage (figurKits.js), the aura from the character types.
	// Optionally a LOCAL picture sheet (static/lokal/, never in git or a build) is shown instead; if it is
	// missing, the SVG figure appears, so the app works without any local picture.
	import { onMount } from 'svelte';
	import { figurVon } from '#lib/aussehen.js';
	import { kitVon, hellesKit } from '#lib/figurKits.js';

	let {
		figur = 'f1',
		kit = 'E',
		ansicht = 'ganz', // 'ganz' | 'portrait'
		pose = 'stand', // 'stand' | 'sieg'
		aura = null, // { haupt: '#hex', neben: '#hex' | null }
		effekte = 1, // 0 off, 1 subtle, 2 epic
		silhouette = false, // locked kit: dark outline only
		beschreibung = '', // text alternative; empty = decorative
		sprite = null, // optional local sheet { src, spalten, zeilen = 1, index }
		groesse = null // CSS height, e.g. '18rem'
	} = $props();

	const uid = $props.id();
	let f = $derived(figurVon(figur) ?? figurVon('f1'));
	let k = $derived(kitVon(kit));
	let hell = $derived(hellesKit(kit));
	let augen = $derived(aura?.haupt ?? '#3d8bff');
	let viewBox = $derived(ansicht === 'portrait' ? '46 14 108 108' : '0 0 200 360');
	let mitFluegeln = $derived(kit === 'SSS' && ansicht === 'ganz');

	// local picture sheet: shown only after it has loaded; any error keeps the SVG
	let spriteDa = $state(false);
	onMount(() => {
		if (!sprite?.src) return;
		const bild = new Image();
		bild.onload = () => (spriteDa = bild.naturalWidth > 0);
		bild.src = sprite.src;
	});
	let spriteStil = $derived.by(() => {
		if (!sprite) return '';
		const sp = sprite.spalten ?? 1;
		const ze = sprite.zeilen ?? 1;
		const x = sp > 1 ? ((sprite.index % sp) / (sp - 1)) * 100 : 0;
		const y = ze > 1 ? (Math.floor(sprite.index / sp) / (ze - 1)) * 100 : 0;
		return `background-image:url(${sprite.src});background-size:${sp * 100}% ${ze * 100}%;background-position:${x}% ${y}%;aspect-ratio:${sprite.verhaeltnis ?? '0.5'}`;
	});

	const haarPfade = {
		kurz: 'M77 62 Q74 30 100 30 Q126 30 123 62 Q119 46 104 43 Q96 50 86 46 Q80 52 77 62Z',
		fade: 'M80 54 Q80 33 100 33 Q120 33 120 54 Q112 42 100 42 Q88 42 80 54Z',
		wuschel:
			'M76 64 Q70 44 80 36 Q82 24 96 28 Q104 18 114 28 Q128 26 126 42 Q132 52 124 64 Q120 50 110 46 Q104 54 96 47 Q86 54 82 48 Q78 54 76 64Z',
		undercut: 'M80 58 Q78 34 100 30 Q126 26 130 44 Q122 40 120 48 Q110 42 98 46 Q86 46 80 58Z',
		lang: 'M76 96 Q68 60 76 40 Q86 26 100 28 Q118 26 126 42 Q132 62 124 98 L118 98 Q122 70 118 52 Q108 44 96 46 Q86 46 82 54 Q78 72 82 98Z',
		stachel:
			'M76 62 L70 44 L82 46 L80 26 L92 38 L98 18 L106 36 L118 22 L118 42 L132 38 L124 52 L124 62 Q118 48 100 44 Q84 46 76 62Z',
		zoepfe: 'M78 60 Q76 32 100 31 Q124 32 122 60 Q116 44 100 42 Q84 44 78 60Z',
		locken: ''
	};
	const locken = [
		[80, 50, 8],
		[86, 38, 9],
		[98, 32, 10],
		[111, 36, 9],
		[119, 48, 8],
		[92, 44, 7],
		[106, 43, 7]
	];
</script>

<div
	class="figur"
	style:--px={(((f.nr - 1) % 4) * 100) / 3 + '%'}
	style:--py={f.nr > 4 ? '100%' : '0%'}
	class:portrait={ansicht === 'portrait' && !silhouette && !sprite && !!figurVon(figur)}
	class:effekt-aus={effekte === 0}
	class:episch={effekte === 2}
	style:--auge={augen}
	style:height={groesse}
	role={beschreibung ? 'img' : undefined}
	aria-label={beschreibung || undefined}
	aria-hidden={beschreibung ? undefined : 'true'}
>
	{#if sprite && spriteDa && !silhouette}
		<div class="sprite" style={spriteStil}></div>
	{:else}
		<svg {viewBox} focusable="false" aria-hidden="true" preserveAspectRatio="xMidYMax meet">
			<defs>
				<radialGradient id="{uid}-aura" cx="50%" cy="45%" r="55%">
					<stop offset="0" stop-color={aura?.haupt ?? '#72eaff'} stop-opacity="0.55" />
					<stop offset="0.55" stop-color={aura?.haupt ?? '#72eaff'} stop-opacity="0.16" />
					<stop offset="1" stop-color={aura?.haupt ?? '#72eaff'} stop-opacity="0" />
				</radialGradient>
				<linearGradient id="{uid}-stoff" x1="0" y1="0" x2="1" y2="1">
					<stop offset="0" stop-color={k.grund} />
					<stop offset="1" stop-color={k.schatten} />
				</linearGradient>
				<linearGradient id="{uid}-fluegel" x1="1" y1="0.6" x2="0" y2="0.2">
					<stop offset="0" stop-color="#fff4c8" stop-opacity="0.95" />
					<stop offset="0.6" stop-color="#ffcf4a" stop-opacity="0.55" />
					<stop offset="1" stop-color="#ff9d2e" stop-opacity="0.05" />
				</linearGradient>
				<clipPath id="{uid}-trikot">
					<path
						d="M67 100 Q100 88 133 100 L138 135 129 165 133 198 114 203 68 198 71 168 62 135Z"
					/>
					<path d="M70 100 L44 118 L52 150 L68 142Z" />
					<path d="M130 100 L156 118 L148 150 L132 142Z" />
				</clipPath>
				<filter id="{uid}-sil" x="-10%" y="-10%" width="120%" height="120%">
					<feMorphology in="SourceAlpha" operator="dilate" radius="1.4" result="rand" />
					<feFlood flood-color="#3a5f93" result="randfarbe" />
					<feComposite in="randfarbe" in2="rand" operator="in" result="umriss" />
					<feFlood flood-color="#0c172e" result="fuellung" />
					<feComposite in="fuellung" in2="SourceAlpha" operator="in" result="innen" />
					<feMerge><feMergeNode in="umriss" /><feMergeNode in="innen" /></feMerge>
				</filter>
				<filter id="{uid}-glut" x="-20%" y="-20%" width="140%" height="140%">
					<feGaussianBlur stdDeviation="2.2" result="b" />
					<feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
				</filter>
			</defs>

			<!-- aura behind the figure: main type as glow, secondary type as a thin ring -->
			{#if effekte > 0 && !silhouette}
				<g class="aura">
					<ellipse cx="100" cy="170" rx="96" ry="170" fill="url(#{uid}-aura)" />
					{#if aura?.neben}
						<ellipse
							class="ring"
							cx="100"
							cy="180"
							rx="78"
							ry="150"
							fill="none"
							stroke={aura.neben}
							stroke-width="1.4"
							stroke-dasharray="6 10"
							opacity="0.7"
						/>
					{/if}
					{#if effekte === 2}
						<g class="geometrie" stroke={aura?.haupt ?? '#72eaff'} fill="none" opacity="0.45">
							<polygon points="100,40 176,170 100,300 24,170" stroke-width="1" />
							<circle cx="100" cy="170" r="62" stroke-width="0.8" />
						</g>
					{/if}
				</g>
			{/if}

			<g filter={silhouette ? `url(#${uid}-sil)` : undefined}>
				{#if mitFluegeln && !silhouette}
					<g stroke="#ffea98" fill="none">
						<ellipse cx="100" cy="20" rx="33" ry="7" stroke-width="2.5" /><path
							d="M100 2 108 17 100 32 92 17Z"
							fill="white"
						/>
					</g>{/if}
				<!-- energy wings of the divine kit (SSS) -->
				{#if mitFluegeln}
					<g class="fluegel" stroke="#ffdf83" stroke-width="1.2" fill="url(#{uid}-fluegel)">
						<path
							d="M92 116 Q60 60 8 54 Q30 74 22 92 Q44 92 34 116 Q56 112 50 140 Q72 128 92 134Z"
						/>
						<path
							d="M108 116 Q140 60 192 54 Q170 74 178 92 Q156 92 166 116 Q144 112 150 140 Q128 128 108 134Z"
						/>
					</g>
				{/if}

				<!-- Mirrored legs with shin highlights, cleats and separate cuffs. -->
				{#each [false, true] as flip (flip)}
					<g transform={flip ? 'translate(200 0) scale(-1 1)' : undefined}>
						<path d="M66 227 95 233 86 272 84 285 63 282 65 269Z" fill={f.hautFarbe} />
						<path
							d="M93 237 84 270 78 278 76 263 67 253 76 256 75 240Z"
							fill="#07132c"
							opacity=".32"
						/>
						<path
							d="M64 275 86 277Q86 292 77 309L73 333 57 331Z"
							fill={k.stutzen}
							stroke={k.rand}
							stroke-opacity=".52"
							stroke-width="1.25"
						/>
						<path d="M64 280 85 282M63 285 84 287" stroke={k.rand} stroke-width="2" />
						<path d="M78 290 83 289 73 331 66 331Z" fill="#08112e" opacity=".38" />
						<path
							d="M57 325 66 330 75 326 77 342 44 347 34 345Q33 340 45 337Z"
							fill="#071122"
							stroke={k.rand}
							stroke-width="1.4"
						/>
						<path
							d="M49 341 63 334 57 341 71 336M44 347v3m23-6v3"
							stroke={k.rand}
							stroke-width="2"
							fill="none"
						/>
					</g>
				{/each}
				<!-- shorts -->
				<path d="M68 196H132L145 243 106 251 100 226 94 251 55 243Z" fill={k.hose} />
				<path d="M68 196 L132 196 L132.6 203 L67.4 203Z" fill={k.rand} opacity="0.5" />

				<path d="M66 203 56 242 61 243 71 204M134 203 144 242 139 243 129 204" fill={k.rand} /><path
					d="M70 211 97 226 91 243 86 227M130 211 103 226 109 243 114 227"
					fill="#020719"
					opacity=".4"
				/>
				<path
					d="M51 139 66 143 59 165 57 180 48 201 49 211 42 220 33 215 34 202 40 193 42 168Z"
					fill={f.hautFarbe}
				/>
				<!-- right arm, raised in the victory pose -->
				<g transform={pose === 'sieg' ? 'rotate(-150 140 112)' : undefined}>
					<path
						d="M149 139 134 143 141 165 143 180 152 201 151 211 158 220 167 215 166 202 160 193 158 168Z"
						fill={f.hautFarbe}
					/>
					<path d="M130 100 L156 118 L148 150 L132 142Z" fill="url(#{uid}-stoff)" />
				</g>

				<!-- neck and shirt -->
				<path d="M91 78 h18 v24 h-18z" fill={f.hautFarbe} />
				<path d="M91 92 h18 v6 h-18z" fill="#000" opacity="0.12" />
				<path
					d="M67 100 Q100 88 133 100 L138 135 129 165 133 198 114 203 68 198 71 168 62 135Z"
					fill="url(#{uid}-stoff)"
				/>
				<path d="M70 100 L44 118 L52 150 L68 142Z" fill="url(#{uid}-stoff)" />

				<!-- kit pattern, clipped to the shirt -->
				<g clip-path="url(#{uid}-trikot)">
					{#if k.muster === 'silber'}
						<path d="M66 132 L100 150 L134 132" stroke={k.rand} stroke-width="5" fill="none" />
						<path d="M44 132 L70 124 M130 124 L156 132" stroke={k.rand} stroke-width="4" />
					{:else if k.muster === 'blitz'}
						<path
							d="M58 104 L94 138 L84 146 L124 196"
							stroke={k.rand}
							stroke-width="5"
							fill="none"
							stroke-linejoin="bevel"
							filter="url(#{uid}-glut)"
						/>
					{:else if k.muster === 'kristall'}
						<path d="M100 116 L116 142 L100 176 L84 142Z" fill={k.rand} opacity="0.5" />
						<path d="M100 116 L100 176 M84 142 L116 142" stroke="#e9fffd" stroke-width="1" />
						<path
							d="M70 110 L84 142 L68 190 M130 110 L116 142 L132 190"
							stroke={k.rand}
							opacity="0.55"
							fill="none"
						/>
					{:else if k.muster === 'krone'}
						<path
							d="M78 156 L86 138 L100 152 L114 138 L122 156"
							stroke={k.rand}
							stroke-width="3.5"
							fill="none"
						/>
						<path
							d="M66 190 h68 v10 h-68z M44 140 L68 136 M132 136 L156 140"
							stroke={k.rand}
							fill={k.rand}
							stroke-width="5"
						/>
					{:else if k.muster === 'obsidian'}
						<g stroke={k.rand} stroke-width="2" fill="none" filter="url(#{uid}-glut)">
							<path d="M66 118 L100 160 L134 118" />
							<path d="M70 196 L100 160 L130 196" />
							<path d="M44 128 L66 136 M156 128 L134 136" />
						</g>
					{:else if k.muster === 'strahlen'}
						<g stroke={k.kragen} stroke-width="2" opacity="0.6">
							{#each [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330] as w (w)}
								<path d="M100 146 l0 -60" transform="rotate({w} 100 146)" />
							{/each}
						</g>
						<circle cx="100" cy="146" r="9" fill={k.kragen} opacity="0.75" />
					{:else if k.muster === 'apotheose'}
						<g stroke={k.kragen} fill="none" stroke-width="2">
							<circle cx="100" cy="146" r="22" />
							<polygon points="100,126 117,136 117,156 100,166 83,156 83,136" />
							<circle cx="100" cy="146" r="5" fill={k.kragen} />
						</g>
						<path d="M66 190 h68 v10 h-68z" fill={k.kragen} />
						<path d="M44 140 L68 136 M132 136 L156 140" stroke={k.kragen} stroke-width="6" />
					{/if}
				</g>

				<g clip-path="url(#{uid}-trikot)">
					<path
						d="M56 107 76 132 72 161 95 187 76 178 87 202 60 198ZM144 107 126 134 128 162 106 180 126 172 115 203 139 199Z"
						fill="#02081a"
						opacity=".32"
					/>
					<path
						d="M48 119 70 103 92 113 72 109 67 121ZM152 119 130 103 108 113 128 109 133 121Z"
						fill="#efffff"
						opacity=".38"
					/>
					<path
						d="M44 134 67 128M44 139 67 133M156 134 133 128M156 139 133 133"
						stroke={k.rand}
						stroke-width="2.2"
					/>
				</g>
				<!-- collar and crest (FCWB shield, simple) -->
				<path d="M86 96 L100 113 L114 96" stroke={k.kragen} stroke-width="5" fill="none" />
				<g transform="translate(110 114)">
					<path
						d="M0 0 h13 v9 q0 8 -6.5 11 q-6.5 -3 -6.5 -11z"
						fill="#ffffff"
						stroke={hell ? '#1a56dc' : k.rand}
						stroke-width="1.2"
					/>
					<path d="M3.2 2.5 h6.6 v6 q0 5 -3.3 7 q-3.3 -2 -3.3 -7z" fill="#1a56dc" />
				</g>

				<!-- head -->
				<g transform={ansicht === 'ganz' ? 'translate(20 15) scale(.8)' : undefined}>
					{#if f.frisur === 'lang' || f.frisur === 'zoepfe'}
						<path
							d={f.frisur === 'lang'
								? 'M78 60 Q72 90 80 104 L120 104 Q128 90 122 60Z'
								: 'M76 62 Q72 84 74 120 h7 Q80 90 82 66Z M124 62 Q128 84 126 120 h-7 Q120 90 118 66Z'}
							fill={f.haar}
						/>
					{/if}
					<ellipse cx="79" cy="64" rx="4" ry="6" fill={f.hautFarbe} />
					<ellipse cx="121" cy="64" rx="4" ry="6" fill={f.hautFarbe} />
					<path
						d="M79 52 Q79 32 100 32 Q121 32 121 52 L120 72 Q116 88 100 92 Q84 88 80 72Z"
						fill={f.hautFarbe}
					/>
					{#if f.bart}
						<path
							d="M81 70 Q84 90 100 92 Q116 90 119 70 Q114 84 100 86 Q86 84 81 70Z"
							fill={f.haar}
							opacity="0.85"
						/>
					{/if}
					<path d="M80 48 105 53 96 59 99 75 92 81 100 90 84 81Z" fill="#100926" opacity=".19" />
					{#each [false, true] as flip (flip)}
						<g transform={flip ? 'translate(200 0) scale(-1 1)' : undefined}>
							<path d="M84 60 97 64 95 68 88 67Z" fill="#fff" />
							<path d="M85 61 97 64" stroke="#080f23" stroke-width="1.7" />
							<path d="M83 55 98 61 95 57 86 53Z" fill={f.haar} />
							<circle cx="92" cy="65" r="2.5" fill={augen} /><circle
								cx="92"
								cy="65"
								r="1.6"
							/><circle cx="93" cy="64" r=".65" fill="white" />
						</g>
					{/each}
					<path
						d="M100 67 97 74 101 75 M94 81 106 80"
						fill="none"
						stroke="#321f28"
						stroke-width="1.35"
					/>
					<!-- hair -->
					{#if f.frisur === 'locken'}
						<g fill={f.haar}>
							{#each locken as [x, y, r] (`${x}-${y}`)}<circle cx={x} cy={y} {r} />{/each}
						</g>
					{:else}
						<path d={haarPfade[f.frisur]} fill={f.haar} />
					{/if}
					{#if f.frisur === 'fade'}
						<path
							d="M80 54 Q79 64 80 70 M120 54 Q121 64 120 70"
							stroke={f.haar}
							stroke-width="2"
							opacity="0.5"
						/>
					{/if}
				</g>
			</g>
		</svg>
	{/if}
</div>

<style>
	/* One shared atlas for all eight fictional looks. Keep the SVG beneath it for offline use. */
	.portrait {
		container-type: size;
		overflow: hidden;
	}
	.portrait::after {
		content: '';
		position: absolute;
		left: 50%;
		top: 50%;
		width: max(100cqw, 100cqh);
		aspect-ratio: 1;
		transform: translate(-50%, -50%);
		background-image: url('/ardor17/portraits.webp');
		background-size: max(400cqw, 400cqh) max(200cqw, 200cqh);
		background-position: var(--px) var(--py);
		pointer-events: none;
	}

	.figur {
		position: relative;
		display: block;
		width: 100%;
		height: 100%;
	}
	svg {
		display: block;
		width: 100%;
		height: 100%;
		overflow: hidden; /* the portrait is a crop of the full figure */
	}
	.sprite {
		height: 100%;
		margin: 0 auto;
		background-repeat: no-repeat;
	}
	@media (prefers-reduced-motion: no-preference) {
		.aura {
			transform-origin: 100px 170px;
			animation: atmen 5s ease-in-out infinite alternate;
		}
		.ring {
			animation: fliessen 6s linear infinite;
		}
		.episch .geometrie {
			transform-origin: 100px 170px;
			animation: drehen 40s linear infinite reverse;
		}
		.figur:not(.effekt-aus) .fluegel {
			transform-origin: 100px 120px;
			animation: schweben 4s ease-in-out infinite alternate;
		}
	}
	@keyframes atmen {
		to {
			opacity: 0.7;
			transform: scale(1.04);
		}
	}
	@keyframes drehen {
		to {
			transform: rotate(360deg);
		}
	}
	@keyframes fliessen {
		to {
			stroke-dashoffset: -160;
		}
	}
	@keyframes schweben {
		to {
			transform: translateY(-4px) scale(1.02);
		}
	}
</style>
