<script>
	// Paket 23 (TR2: explain exercises visually): two or three drawn phases of a movement with a short text.
	// Neutral outline, no person and no kit. A pose is a list of joints in a 100 × 100 box, seen from the side:
	// k head, s shoulder, e elbow, h hand, p hip, n knee, f foot, n2/f2 other leg. The posture is a draft.
	let { bild } = $props();

	const BILDER = {
		kniebeuge: [
			[
				'Stehen',
				'Füsse hüftbreit, Brust aufrecht.',
				{
					k: [50, 16],
					s: [50, 30],
					e: [57, 40],
					h: [64, 32],
					p: [50, 54],
					n: [51, 74],
					f: [50, 93]
				}
			],
			[
				'Absenken',
				'Gesäss nach hinten, Fersen am Boden.',
				{
					k: [56, 34],
					s: [52, 47],
					e: [61, 53],
					h: [71, 47],
					p: [36, 68],
					n: [58, 73],
					f: [50, 93]
				}
			],
			[
				'Hochdrücken',
				'Kräftig zurück in den Stand.',
				{
					k: [51, 18],
					s: [50, 32],
					e: [57, 42],
					h: [64, 34],
					p: [48, 56],
					n: [53, 75],
					f: [50, 93]
				}
			]
		],
		ausfallschritt: [
			[
				'Schrittstellung',
				'Oberkörper aufrecht, Blick nach vorne.',
				{
					k: [50, 14],
					s: [50, 28],
					e: [46, 41],
					h: [50, 53],
					p: [50, 53],
					n: [60, 72],
					f: [66, 93],
					n2: [40, 73],
					f2: [28, 90]
				}
			],
			[
				'Absenken',
				'Vorderes Knie bleibt über dem Fuss.',
				{
					k: [50, 26],
					s: [50, 40],
					e: [46, 53],
					h: [50, 65],
					p: [49, 65],
					n: [68, 69],
					f: [67, 93],
					n2: [41, 88],
					f2: [22, 88]
				}
			],
			[
				'Hochkommen',
				'Über die vordere Ferse drücken.',
				{
					k: [50, 16],
					s: [50, 30],
					e: [46, 43],
					h: [50, 55],
					p: [50, 55],
					n: [61, 73],
					f: [66, 93],
					n2: [40, 75],
					f2: [28, 90]
				}
			]
		],
		stuetz: [
			[
				'Aufstützen',
				'Ellbogen unter den Schultern.',
				{
					k: [18, 62],
					s: [31, 65],
					e: [31, 90],
					h: [18, 91],
					p: [57, 78],
					n: [74, 91],
					f: [92, 90]
				}
			],
			[
				'Halten',
				'Schulter, Hüfte und Ferse bilden eine Linie. Ruhig atmen.',
				{
					k: [16, 58],
					s: [29, 62],
					e: [29, 90],
					h: [16, 91],
					p: [57, 71],
					n: [75, 80],
					f: [92, 89]
				}
			]
		],
		seitstuetz: [
			[
				'Seitlich hinlegen',
				'Ellbogen unter der Schulter, Beine gestreckt.',
				{
					k: [22, 60],
					s: [32, 68],
					e: [32, 91],
					h: [20, 91],
					p: [57, 87],
					n: [75, 89],
					f: [93, 90]
				}
			],
			[
				'Hüfte heben',
				'Der Körper bildet eine Linie. Hüfte nicht absinken lassen.',
				{
					k: [20, 49],
					s: [31, 59],
					e: [31, 91],
					h: [19, 91],
					p: [57, 71],
					n: [75, 80],
					f: [93, 89]
				}
			]
		],
		einbeinstand: [
			[
				'Stehen',
				'Gewicht auf den ganzen Fuss.',
				{
					k: [50, 14],
					s: [50, 28],
					e: [42, 40],
					h: [38, 51],
					p: [50, 53],
					n: [51, 73],
					f: [50, 93]
				}
			],
			[
				'Ein Bein lösen',
				'Hüfte bleibt waagrecht, Knie leicht gebeugt.',
				{
					k: [50, 16],
					s: [50, 30],
					e: [61, 37],
					h: [73, 35],
					p: [50, 55],
					n: [53, 74],
					f: [50, 93],
					n2: [66, 63],
					f2: [62, 81]
				}
			]
		],
		sprung: [
			[
				'Ausholen',
				'Knie beugen, Arme nach hinten.',
				{
					k: [57, 36],
					s: [52, 48],
					e: [41, 54],
					h: [31, 48],
					p: [37, 68],
					n: [58, 74],
					f: [50, 93]
				}
			],
			[
				'Abspringen',
				'Arme schwingen mit, ganz strecken.',
				{ k: [50, 9], s: [50, 22], e: [57, 12], h: [61, 2], p: [50, 46], n: [51, 64], f: [48, 80] }
			],
			[
				'Weich landen',
				'Knie über den Zehen, leise aufkommen.',
				{
					k: [56, 32],
					s: [52, 45],
					e: [61, 52],
					h: [71, 48],
					p: [38, 65],
					n: [58, 72],
					f: [50, 93]
				}
			]
		],
		antritt: [
			[
				'Bereit',
				'Leicht nach vorne geneigt.',
				{
					k: [59, 26],
					s: [52, 38],
					e: [44, 49],
					h: [54, 54],
					p: [40, 58],
					n: [55, 71],
					f: [50, 93],
					n2: [34, 77],
					f2: [20, 91]
				}
			],
			[
				'Abdrücken',
				'Kurze, kräftige Schritte, Arme schwingen.',
				{
					k: [67, 22],
					s: [58, 33],
					e: [68, 44],
					h: [78, 36],
					p: [43, 54],
					n: [62, 60],
					f: [57, 78],
					n2: [32, 72],
					f2: [16, 88]
				}
			],
			[
				'Aufrichten',
				'Nach und nach aufrecht laufen.',
				{
					k: [56, 15],
					s: [52, 28],
					e: [62, 38],
					h: [71, 29],
					p: [48, 53],
					n: [65, 60],
					f: [60, 78],
					n2: [42, 74],
					f2: [27, 86]
				}
			]
		],
		nordic: [
			[
				'Aufrecht knien',
				'Fersen werden festgehalten.',
				{
					k: [42, 22],
					s: [42, 36],
					e: [49, 46],
					h: [55, 38],
					p: [42, 62],
					n: [42, 90],
					f: [66, 90]
				}
			],
			[
				'Langsam sinken',
				'Knie, Hüfte und Schulter bleiben eine Linie.',
				{
					k: [16, 42],
					s: [24, 52],
					e: [18, 63],
					h: [11, 58],
					p: [33, 71],
					n: [42, 90],
					f: [66, 90]
				}
			],
			[
				'Abfangen',
				'Mit den Händen weich auffangen.',
				{ k: [6, 72], s: [15, 76], e: [10, 85], h: [15, 91], p: [30, 82], n: [42, 90], f: [66, 90] }
			]
		]
	};
	let phasen = $derived(BILDER[bild] ?? []);
	const p = (...punkte) => punkte.map((x) => x.join(' ')).join(' L');
</script>

{#if phasen.length}
	<ol class="folge">
		{#each phasen as [titel, text, g], i (i)}
			<li>
				<svg viewBox="-4 0 104 100" aria-hidden="true" focusable="false">
					<path class="boden" d="M4 96H96" />
					{#if g.n2}<path class="hinten" d="M{p(g.p, g.n2, g.f2)}" />{/if}
					<path class="bein" d="M{p(g.p, g.n, g.f)}" />
					<path class="rumpf" d="M{p(g.s, g.p)}" />
					<path class="arm" d="M{p(g.s, g.e, g.h)}" />
					<circle cx={g.k[0]} cy={g.k[1]} r="7.5" />
				</svg>
				<p><strong>{i + 1}. {titel}</strong><br />{text}</p>
			</li>
		{/each}
	</ol>
{/if}

<style>
	.folge {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 6rem), 1fr));
		gap: 0.4rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	li {
		padding: 0.4rem;
		border: 1px solid var(--rand-leicht);
		border-radius: var(--radius-klein);
		background: #0b1a33;
	}
	svg {
		display: block;
		width: 100%;
		max-height: 9rem;
	}
	path {
		fill: none;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.boden {
		stroke: #35557f;
		stroke-width: 2;
	}
	.rumpf {
		stroke: #3d8bff;
		stroke-width: 11;
	}
	.bein {
		stroke: #8fd8ff;
		stroke-width: 7;
	}
	.hinten {
		stroke: #4b78ab;
		stroke-width: 7;
	}
	.arm {
		stroke: #dff6ff;
		stroke-width: 5;
	}
	circle {
		fill: #dff6ff;
	}
	p {
		margin: 0.3rem 0 0;
		font-size: 0.88rem;
	}
</style>
