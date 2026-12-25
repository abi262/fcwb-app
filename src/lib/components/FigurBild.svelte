<script>
	// Figure without a picture: monogram in the club colours. The figure pictures of Paket 06 are
	// not in the app until their use is cleared (open point, README 4.1.11).
	let { figur, gross = false } = $props();
</script>

<span class="figur" class:gross aria-hidden="true">{figur.name.slice(0, 1)}</span>

<style>
	.figur {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex: none;
		width: 2.5rem;
		height: 2.5rem;
		border-radius: 50%;
		background: linear-gradient(160deg, var(--blau-dunkel), var(--blau-tief));
		color: var(--auf-farbe);
		font-weight: 800;
		font-size: 1.1rem;
	}
	.gross {
		width: 4rem;
		height: 4rem;
		font-size: 1.8rem;
	}
</style>
