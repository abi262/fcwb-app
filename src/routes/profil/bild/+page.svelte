<script>
	// Paket 13: PNG of the player card (draft Profil.html: canvas 1080 × 900). Drawn in the browser from the
	// fields the server sent; the file is only saved on this device (download), never uploaded or shared.
	import { onMount, tick, untrack } from 'svelte';
	import AppHeader from '#lib/components/AppHeader.svelte';
	import { figurVon } from '#lib/aussehen.js';
	import { EMBLEM, FLUEGEL, figurBild, figurKitBild, zeichneFigur } from '#lib/kitBild.js';

	let { data } = $props();

	// start values only: afterwards the checkboxes own the choice
	let auswahl = $state(untrack(() => Object.fromEntries(data.felder.map((f) => [f.id, f.an]))));
	let leinwand = $state(null);
	let href = $state('');
	let bereit = $state(false);

	// public pictures only (kitBild.js): neither the local crest nor any personal picture
	const lade = (src) =>
		new Promise((fertig) => {
			const bild = new Image();
			bild.onload = () => fertig(bild);
			bild.onerror = () => fertig(null);
			bild.src = src;
		});
	const nr = untrack(() => figurVon(data.figur.figur)?.nr ?? 1);
	let bilder = null;
	async function ladeBilder() {
		const mitFluegeln = data.effekte && data.figur.trikot === 'SSS';
		const [figur, kit, emblem, fluegel] = await Promise.all(
			[figurBild(nr), figurKitBild(nr, data.figur.trikot), EMBLEM, mitFluegeln && FLUEGEL].map(
				(src) => (src ? lade(src) : null)
			)
		);
		return { figur, kit, emblem, fluegel };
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
		bilder ??= await ladeBilder();
		if (data.effekte) {
			const glut = ctx.createRadialGradient(780, 420, 40, 780, 420, 460);
			glut.addColorStop(0, `${farbe}77`);
			glut.addColorStop(1, `${farbe}00`);
			ctx.fillStyle = glut;
			ctx.fillRect(0, 0, 1080, 900);
		}
		zeichneFigur(ctx, bilder, nr, data.figur.trikot, 500, 70, 600);
		// calm ground for the text and a soft lower edge
		const grund = ctx.createLinearGradient(420, 0, 640, 0);
		grund.addColorStop(0, '#081a3cee');
		grund.addColorStop(1, '#081a3c00');
		ctx.fillStyle = grund;
		ctx.fillRect(0, 0, 640, 900);
		const fuss = ctx.createLinearGradient(0, 760, 0, 900);
		fuss.addColorStop(0, '#04102400');
		fuss.addColorStop(1, '#041024');
		ctx.fillStyle = fuss;
		ctx.fillRect(0, 760, 1080, 140);
		ctx.strokeStyle = farbe;
		ctx.lineWidth = 6;
		ctx.strokeRect(12, 12, 1056, 876);
		if (bilder.emblem) ctx.drawImage(bilder.emblem, 42, 34, 84, 88);
		ctx.fillStyle = '#ffffff';
		ctx.font = 'italic 900 48px Arial';
		ctx.fillText('ARDOR', 142, 98);
		ctx.fillStyle = '#3fa9ff';
		ctx.fillText('XI', 334, 98);
		ctx.fillStyle = '#ffffff';
		let y = 225;
		for (const f of data.felder.filter((f) => auswahl[f.id])) {
			const gross = f.id === 'name';
			ctx.font = `${gross ? 'italic 900 70px' : 'bold 38px'} Arial`;
			if (f.id === 'titel') ctx.fillStyle = '#ffe096';
			ctx.fillText(f.wert, 45, y, 520);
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
</style>
