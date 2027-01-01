<script>
	import { STATUS_LABEL } from '#lib/status.js';

	// P4 (#56): icon AND text for every status
	const ZEICHEN = { offen: '○', erledigt: '✓', ersetzt: '⇄', ausgelassen: '–' };

	// Status is always shown with text AND colour (not colour only)
	let { status, pfeil = false } = $props();
</script>

<span class="badge badge-{status}">
	<span aria-hidden="true">{ZEICHEN[status] ?? ''}</span>
	<span>{STATUS_LABEL[status] ?? status}</span>{#if pfeil}<span aria-hidden="true"> ›</span>{/if}
</span>

<style>
	.badge {
		display: inline-block;
		padding: 0.15rem 0.6rem;
		border-radius: 999px;
		font-size: 0.85rem;
		font-weight: 600;
		max-width: 100%;
		hyphens: auto;
		hyphenate-limit-chars: 12 6 6;
	}
	.badge-offen {
		background: var(--blau-hell);
		color: var(--akzent-text);
	}
	.badge-erledigt {
		background: var(--gruen-hell);
		color: var(--gruen);
	}
	/* "Ersetzt" counts like "erledigt": own colour, icon and text tell the difference */
	.badge-ersetzt {
		background: var(--ersetzt-hell);
		color: var(--ersetzt);
		outline: 1px dashed var(--ersetzt);
		outline-offset: -1px;
	}
	.badge-ausgelassen {
		background: var(--grau-status-hell);
		color: var(--grau-status);
	}
</style>
