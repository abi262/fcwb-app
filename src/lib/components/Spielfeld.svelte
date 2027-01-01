<script>
	// Paket 29: one pitch for the team page (published line-up, general system) and the trainer's tactics
	// board. Real text for every position (list), the grass and the lines are decoration.
	// spots: [{ id, kurz, x, y (0–140), name?, figur?, eigene?, fremd?, abgesagt?, gewaehlt?, href?, hinweis? }]
	import CharakterFigur from './CharakterFigur.svelte';

	let {
		spots,
		namen = true, // false: only the codes (general system)
		beschriftung = 'Spielfeld'
	} = $props();
</script>

{#snippet inhalt(s)}
	<span class="bild" class:leer={!s.figur}>
		{#if s.figur}
			<CharakterFigur figur={s.figur} ansicht="portrait" effekte={0} />
		{:else}
			<span class="code" aria-hidden="true">{!namen ? s.kurz : s.href ? '+' : '?'}</span>
		{/if}
	</span>
	<span class="schild">
		<span class="kurz" class:sr-only={!namen}>{s.kurz}</span>
		{#if namen}<span class="name">{s.name ?? 'offen'}</span>{/if}
		{#if s.eigene}<span class="sr-only"> (deine Position)</span>{/if}
		{#if s.hinweis}<span class="sr-only">, {s.hinweis}</span>{/if}
	</span>
{/snippet}

<div class="feld" class:klein={!namen}>
	<svg viewBox="0 0 100 140" preserveAspectRatio="none" aria-hidden="true" focusable="false">
		<rect x="3" y="3" width="94" height="134" />
		<line x1="3" y1="70" x2="97" y2="70" />
		<circle cx="50" cy="70" r="12" />
		<rect x="24" y="3" width="52" height="20" />
		<rect x="37" y="3" width="26" height="8" />
		<path d="M40 23a12 12 0 0 0 20 0" />
		<rect x="24" y="117" width="52" height="20" />
		<rect x="37" y="129" width="26" height="8" />
		<path d="M40 117a12 12 0 0 1 20 0" />
	</svg>
	<ul aria-label={beschriftung}>
		{#each spots as s (s.id)}
			<li style:left="{s.x}%" style:top="{(s.y / 140) * 100}%">
				<svelte:element
					this={s.href ? 'a' : 'span'}
					class="spot"
					class:eigene={s.eigene}
					class:fremd={s.fremd}
					class:abgesagt={s.abgesagt}
					class:gewaehlt={s.gewaehlt}
					href={s.href}
					aria-current={s.gewaehlt ? 'true' : undefined}
				>
					{@render inhalt(s)}
				</svelte:element>
			</li>
		{/each}
	</ul>
</div>

<style>
	.feld {
		container-type: inline-size;
		position: relative;
		width: 100%;
		max-width: 27rem;
		margin: 0.4rem auto;
		aspect-ratio: 100 / 146;
		overflow: hidden;
		border: 1px solid var(--rasen-rand);
		border-radius: var(--radius);
		/* mown stripes, floodlight from above and a darker edge */
		background:
			radial-gradient(90% 55% at 50% 8%, rgb(114 234 255 / 0.2), transparent),
			radial-gradient(120% 90% at 50% 50%, transparent 55%, rgb(0 0 0 / 0.45)),
			repeating-linear-gradient(180deg, var(--rasen) 0 10%, var(--rasen-hell) 10% 20%);
	}
	.feld.klein {
		max-width: 18rem;
	}
	svg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		fill: none;
		stroke: var(--auf-farbe);
		stroke-width: 0.5;
		opacity: 0.4;
	}
	ul {
		position: absolute;
		inset: 4% 3% 3%;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	li {
		position: absolute;
		transform: translate(-50%, -50%);
	}
	.spot {
		--ring: var(--akzent-text);
		display: flex;
		flex-direction: column;
		align-items: center;
		width: 21cqw;
		min-width: 48px;
		max-width: 5.6rem;
		min-height: 48px;
		color: var(--text);
		line-height: 1.1;
		text-align: center;
		text-decoration: none;
	}
	.bild {
		display: grid;
		place-items: center;
		width: clamp(38px, 13cqw, 56px);
		aspect-ratio: 1;
		overflow: hidden;
		border: 2px solid var(--ring);
		border-radius: 50%;
		background: var(--hintergrund);
		box-shadow: 0 4px 10px rgb(0 0 0 / 0.45);
	}
	.bild.leer {
		border-style: dashed;
	}
	.klein .bild.leer {
		border-style: solid;
	}
	.code {
		font-weight: 800;
		font-size: 1rem;
		color: var(--akzent-text);
	}
	.schild {
		display: flex;
		flex-direction: column;
		align-items: center;
		max-width: 100%;
		margin-top: -0.4rem;
		padding: 0.1rem 0.35rem 0.15rem;
		border-radius: 6px;
		background: var(--hintergrund);
	}
	.klein .schild {
		position: absolute;
		padding: 0;
	}
	.kurz {
		font-weight: 800;
		font-size: 0.75rem;
		color: var(--akzent-text);
	}
	.name {
		max-width: 100%;
		overflow: hidden;
		font-size: 0.75rem;
		font-weight: 700;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.fremd {
		--ring: var(--gelb);
	}
	.abgesagt {
		--ring: var(--rot);
	}
	.eigene .bild,
	.gewaehlt .bild {
		border-width: 3px;
		box-shadow:
			0 0 0 3px var(--hintergrund),
			0 0 16px 4px var(--akzent-text);
	}
	.eigene .schild,
	.gewaehlt .schild,
	.klein .eigene .bild {
		background: var(--akzent-text);
	}
	.eigene .kurz,
	.eigene .name,
	.gewaehlt .kurz,
	.gewaehlt .name,
	.klein .eigene .code {
		color: var(--auf-akzent);
	}
</style>
