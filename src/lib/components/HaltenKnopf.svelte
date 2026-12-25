<script>
	// Paket 14: seal the pact by holding the button for 3 seconds (draft Erwachen.html). A symbolic gesture
	// only: no fingerprint, no biometrics, no legal obligation; nothing about the press is stored except
	// how it was confirmed (halten / tastatur / klick). Alternatives: hold Enter or Space, or the separate
	// button «Ohne Halten besiegeln» of the page. Without JavaScript the button submits directly (klick).
	import { tick } from 'svelte';

	let { dauer = 3000, farbe = '#6eeaff', hinweisId = '', children } = $props();

	let knopf = $state(null);
	let prozent = $state(0);
	let art = $state('klick');
	let fertig = false;
	let start = 0;
	let rahmen = 0;

	function beginnen(wie) {
		if (start || fertig) return;
		art = wie;
		start = performance.now();
		// always performance.now(): the timestamp of requestAnimationFrame uses another time base in
		// WebKit, which sealed the pact at once (found by the E2E test on the iPhone profile)
		const schritt = () => {
			prozent = Math.min(100, ((performance.now() - start) / dauer) * 100);
			if (prozent >= 100) return abschliessen();
			rahmen = requestAnimationFrame(schritt);
		};
		rahmen = requestAnimationFrame(schritt);
	}
	function abbrechen() {
		cancelAnimationFrame(rahmen);
		start = 0;
		if (!fertig) prozent = 0;
	}
	async function abschliessen() {
		cancelAnimationFrame(rahmen);
		fertig = true;
		await tick();
		knopf?.form?.requestSubmit(knopf);
	}
</script>

<button
	bind:this={knopf}
	class="halten"
	type="submit"
	name="art"
	value={art}
	style:--farbe={farbe}
	style:--pct="{prozent}%"
	aria-describedby={hinweisId || undefined}
	onpointerdown={(e) => {
		if (e.button !== 0) return;
		knopf.setPointerCapture?.(e.pointerId);
		beginnen('halten');
	}}
	onpointerup={abbrechen}
	onpointercancel={abbrechen}
	onlostpointercapture={abbrechen}
	onblur={abbrechen}
	onkeydown={(e) => {
		if (e.key !== 'Enter' && e.key !== ' ') return;
		e.preventDefault();
		if (!e.repeat) beginnen('tastatur');
	}}
	onkeyup={abbrechen}
	oncontextmenu={(e) => e.preventDefault()}
	onclick={(e) => {
		// with JavaScript a short tap does not seal: the page offers the explicit alternative button
		if (!fertig) e.preventDefault();
	}}
>
	{@render children?.()}
	<span class="stand" aria-hidden="true">{prozent > 0 ? `${Math.floor(prozent)} %` : ''}</span>
</button>

<style>
	.halten {
		position: relative;
		display: block;
		width: 170px;
		height: 170px;
		margin: var(--abstand-4) auto;
		padding: 5px;
		border: 0;
		border-radius: 50%;
		background: conic-gradient(var(--farbe) var(--pct, 0%), var(--blau-hell) 0);
		color: var(--farbe);
		cursor: pointer;
		touch-action: none;
		user-select: none;
		-webkit-user-select: none;
		-webkit-touch-callout: none;
	}
	.halten :global(svg) {
		background: var(--hintergrund);
		border-radius: 50%;
	}
	.halten:focus-visible {
		outline: 3px solid #ffffff;
		outline-offset: 4px;
	}
	.stand {
		position: absolute;
		left: 0;
		right: 0;
		bottom: -1.6rem;
		color: var(--text-leise);
		font-size: 0.85rem;
		font-weight: 700;
	}
</style>
