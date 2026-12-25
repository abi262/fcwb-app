<script>
	// Paket 23: the ARDOR XI logo in one compact line for every page (flame A as picture, name as text).
	// The logo was designed by the project owner; public release 22.12.2026. The picture is decorative,
	// because the name stands next to it as real text (nurZeichen: the name becomes the text alternative).
	// gross: start page and introduction. verein: small addition behind the name.
	let { gross = false, nurZeichen = false, verein = '' } = $props();
</script>

<span class="ardor-marke" class:gross>
	<img src="/ardor23/emblem.webp" alt={nurZeichen ? 'ARDOR XI' : ''} width="256" height="269" />
	{#if !nurZeichen}
		<span class="schrift">
			<span class="name">ARDOR <span class="xi">XI</span></span>
			{#if verein}<span class="verein">{verein}</span>{/if}
		</span>
	{/if}
</span>

<style>
	.ardor-marke {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		min-width: 0;
		max-width: 100%;
		color: #fff;
	}
	img {
		flex: none;
		width: auto;
		height: min(2.2rem, 48px);
	}
	.schrift {
		display: flex;
		flex-direction: column;
		min-width: 0;
	}
	.name {
		font:
			italic 900 1.15rem/1 Arial,
			Helvetica,
			sans-serif;
		letter-spacing: -0.01em;
	}
	.xi {
		color: #3fa9ff;
	}
	.verein {
		margin-top: 0.2rem;
		font-size: 0.68rem;
		font-weight: 700;
		letter-spacing: 0.1em;
		line-height: 1.25;
		text-transform: uppercase;
	}
	.gross {
		gap: 0.6rem;
	}
	.gross img {
		height: min(clamp(3.4rem, 18vw, 5rem), 20vw);
	}
	.gross .name {
		font-size: min(clamp(1.7rem, 9vw, 2.7rem), 11vw);
	}
	.gross .verein {
		margin-top: 0.3rem;
		font-size: min(clamp(0.62rem, 2.6vw, 0.8rem), 3.6vw);
		letter-spacing: 0.2em;
		overflow-wrap: anywhere;
		text-align: center;
	}
</style>
