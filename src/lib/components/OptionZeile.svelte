<script>
	// ARDOR XI (A1): one row of a list of options (title, short text, arrow), from the design drafts.
	// A link, so it works without JavaScript; at least 48 px high.
	import Icon from '#lib/components/Icon.svelte';

	let { href, titel, text = '', icon = null } = $props();
</script>

<a class="option" {href}>
	{#if icon}
		<span class="symbol"><Icon name={icon} /></span>
	{/if}
	<span class="texte">
		<span class="titel">{titel}</span>
		{#if text}<span class="text">{text}</span>{/if}
	</span>
	<span class="pfeil"><Icon name="pfeil" groesse={18} /></span>
</a>

<style>
	.option {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		min-height: 56px;
		padding: 0.65rem 0.85rem;
		border: 1px solid var(--rand-leicht);
		border-radius: var(--radius);
		background: var(--karte-verlauf);
		color: var(--text);
		text-decoration: none;
	}
	.symbol {
		display: grid;
		place-items: center;
		width: 36px;
		height: 36px;
		flex: none;
		border-radius: 10px;
		background: var(--blau-hell);
		color: var(--eis);
	}
	.texte {
		display: flex;
		flex-direction: column;
		flex: 1;
		min-width: 0;
	}
	.titel {
		font-weight: 800;
		color: var(--akzent-text);
	}
	.text {
		color: var(--text-leise);
		font-size: 0.88rem;
	}
	.pfeil {
		color: var(--text-leise);
	}
	@media (hover: hover) {
		.option:hover {
			border-color: var(--kante);
		}
	}
</style>
