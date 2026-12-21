<script>
	// Paket 13: PNG of the player card (draft Profil.html: canvas 1080 × 900). Drawn in the browser from the
	// fields the server sent; the file is only saved on this device (download), never uploaded or shared.
	import { onMount, tick, untrack } from 'svelte';
	import AppHeader from '#lib/components/AppHeader.svelte';
	import CharakterFigur from '#lib/components/CharakterFigur.svelte';

	let { data } = $props();

	// start values only: afterwards the checkboxes own the choice
	let auswahl = $state(untrack(() => Object.fromEntries(data.felder.map((f) => [f.id, f.an]))));
	let leinwand = $state(null);
	let figurBox = $state(null);
	let href = $state('');
	let bereit = $state(false);

	async function figurBild() {
		const svg = figurBox?.querySelector('svg');
		if (!svg) return null;
		// a standalone SVG picture needs a fixed size and the SVG namespace
		const kopie = svg.cloneNode(true);
		kopie.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
		kopie.setAttribute('width', '420');
		kopie.setAttribute('height', '756');
		const text = new XMLSerializer().serializeToString(kopie);
		const url = URL.createObjectURL(new Blob([text], { type: 'image/svg+xml' }));
		const bild = new Image();
		bild.src = url;
		try {
			await bild.decode();
			return bild;
		} catch {
			return null;
		} finally {
			URL.revokeObjectURL(url);
		}
	}

	async function zeichnen() {
		await tick();
		const ctx = leinwand?.getContext('2d');
		if (!ctx) return;
		const farbe = data.figur.aura?.farbe ?? '#70ebff';
		const verlauf = ctx.createLinearGradient(0, 0, 1080, 900);
		verlauf.addColorStop(0, '#0a1f45');
		verlauf.addColorStop(1, '#030812');
		ctx.fillStyle = verlauf;
		ctx.fillRect(0, 0, 1080, 900);
		const bild = await figurBild();
		if (bild) ctx.drawImage(bild, 620, 60, 420, 756);
		ctx.fillStyle = farbe;
		ctx.font = 'italic bold 44px Arial';
		ctx.fillText('ARDOR XI', 45, 80);
		ctx.fillStyle = '#ffffff';
		let y = 180;
		for (const f of data.felder.filter((f) => auswahl[f.id])) {
			const gross = f.id === 'name';
			ctx.font = `${gross ? 'italic 900 70px' : 'bold 38px'} Arial`;
			if (f.id === 'titel') ctx.fillStyle = '#ffe096';
			ctx.fillText(f.wert, 45, y, 560);
			ctx.fillStyle = '#ffffff';
			y += gross ? 86 : 62;
		}
		ctx.fillStyle = '#9fb4cf';
		ctx.font = '26px Arial';
		ctx.fillText('FCWB 2A · Rückrunde · Studienprototyp', 45, 860);
		href = leinwand.toDataURL('image/png');
		bereit = true;
	}

	onMount(zeichnen);
</script>

<svelte:head>
	<title>Karte als Bild · Profil · FCWB Rückrunde</title>
</svelte:head>

<AppHeader titel="Karte als Bild" zurueckHref="/profil" zurueckText="Zum Profil" />

<main class="inhalt">
	<p>
		Das Bild entsteht auf deinem Gerät und wird nur dort gespeichert. Die App lädt nichts hoch und
		veröffentlicht nichts. Ziele, Rückblicke und dein Pakt sind nie auf dem Bild.
	</p>

	<fieldset class="karte">
		<legend>Auf dem Bild</legend>
		{#each data.felder as f (f.id)}
			<label class="wahl">
				<input
					type="checkbox"
					bind:checked={auswahl[f.id]}
					disabled={f.id === 'name'}
					onchange={zeichnen}
				/>
				<span>{f.name} <span class="leise">{f.wert}</span></span>
			</label>
		{/each}
		<p class="leise">Name und Figur sind immer auf dem Bild.</p>
	</fieldset>

	<p class="sr-only">Vorschau des Bildes: die angehakten Felder und deine Figur.</p>
	<canvas bind:this={leinwand} width="1080" height="900" aria-hidden="true"></canvas>
	<div class="versteckt" bind:this={figurBox} aria-hidden="true">
		<CharakterFigur
			figur={data.figur.figur}
			kit={data.figur.trikot}
			aura={{ haupt: data.figur.aura?.farbe, neben: data.figur.aura?.akzent }}
			effekte={data.effekte ? 1 : 0}
		/>
	</div>

	{#if bereit}
		<a class="btn btn-primaer" {href} download="ARDOR-XI-Karte.png">PNG speichern</a>
	{:else}
		<p class="leise">Die Vorschau braucht JavaScript.</p>
	{/if}
</main>

<style>
	fieldset {
		margin: 0;
	}
	legend {
		font-weight: 800;
	}
	.wahl {
		display: flex;
		align-items: center;
		gap: 0.65rem;
		min-height: 44px;
	}
	.wahl input {
		flex: none;
		width: 22px;
		height: 22px;
	}
	.wahl span {
		display: flex;
		flex-direction: column;
	}
	.leise {
		color: var(--text-leise);
		font-size: 0.88rem;
	}
	canvas {
		display: block;
		width: 100%;
		border-radius: 10px;
		border: 1px solid var(--rand);
	}
	.versteckt {
		position: absolute;
		left: -9999px;
		width: 200px;
		height: 360px;
	}
</style>
