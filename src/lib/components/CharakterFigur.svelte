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
	class:portrait={ansicht === 'portrait'}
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
					<path d="M70 100 Q100 92 130 100 L134 200 L66 200Z" />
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

				<!-- legs, socks, boots -->
				<path d="M84 238 h14 v62 h-14z M102 238 h14 v62 h-14z" fill={f.hautFarbe} />
				<path d="M83 296 h16 v40 h-16z M101 296 h16 v40 h-16z" fill={k.stutzen} />
				<path d="M83 304 h16 v4 h-16z M101 304 h16 v4 h-16z" fill={k.rand} opacity="0.9" />
				<path
					d="M80 334 h20 q4 0 4 6 v6 h-26 q-2 -10 2 -12z M100 334 h20 q4 2 2 12 h-26 v-6 q0 -6 4 -6z"
					fill="#0b1020"
				/>
				<path d="M80 344 h22 M100 344 h22" stroke={k.rand} stroke-width="1.5" />

				<!-- shorts -->
				<path d="M68 196 L132 196 L136 244 L104 246 L100 228 L96 246 L64 244Z" fill={k.hose} />
				<path d="M68 196 L132 196 L132.6 203 L67.4 203Z" fill={k.rand} opacity="0.5" />

				<!-- left arm (viewer's left) -->
				<path d="M46 146 L62 146 L60 200 Q55 212 48 206 Z" fill={f.hautFarbe} />
				<!-- right arm, raised in the victory pose -->
				<g transform={pose === 'sieg' ? 'rotate(-150 140 112)' : undefined}>
					<path d="M138 146 L154 146 L152 206 Q145 212 140 200 Z" fill={f.hautFarbe} />
					<path d="M130 100 L156 118 L148 150 L132 142Z" fill="url(#{uid}-stoff)" />
				</g>

				<!-- neck and shirt -->
				<path d="M91 78 h18 v24 h-18z" fill={f.hautFarbe} />
				<path d="M91 92 h18 v6 h-18z" fill="#000" opacity="0.12" />
				<path d="M70 100 Q100 92 130 100 L134 200 L66 200Z" fill="url(#{uid}-stoff)" />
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
				<!-- eyes: anime style, iris in the aura colour -->
				<g>
					<path d="M86 64 Q91 58 96 63 Q95 70 91 70 Q87 70 86 64Z" fill="#ffffff" />
					<path d="M104 63 Q109 58 114 64 Q113 70 109 70 Q105 70 104 63Z" fill="#ffffff" />
					<circle cx="91.4" cy="65" r="3.6" fill={augen} />
					<circle cx="108.6" cy="65" r="3.6" fill={augen} />
					<circle cx="91.4" cy="65.4" r="1.8" fill="#0b1020" />
					<circle cx="108.6" cy="65.4" r="1.8" fill="#0b1020" />
					<circle cx="92.6" cy="63.6" r="1" fill="#ffffff" />
					<circle cx="109.8" cy="63.6" r="1" fill="#ffffff" />
					<path
						d="M85 62.5 Q91 57 97 62 M103 62 Q109 57 115 62.5"
						stroke="#0b1020"
						stroke-width="1.6"
						fill="none"
					/>
					<path
						d="M85 55 Q91 52 96 54.5 M104 54.5 Q109 52 115 55"
						stroke={f.haar}
						stroke-width="2.2"
						fill="none"
						stroke-linecap="round"
					/>
				</g>
				<path
					d="M100 68 l-1.5 6 h3"
					stroke="#000"
					stroke-opacity="0.2"
					stroke-width="1"
					fill="none"
				/>
				<path
					d="M95 79 Q100 82 105 79"
					stroke="#6b2b22"
					stroke-width="1.6"
					fill="none"
					stroke-linecap="round"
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
		</svg>
	{/if}
</div>

<style>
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
		.fluegel {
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
