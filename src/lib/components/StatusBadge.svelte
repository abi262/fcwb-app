<script>
	import { STATUS_LABEL } from '#lib/status.js';

	// Status is always shown with text AND colour (not colour only)
	let { status, pfeil = false } = $props();
</script>

<span class="badge badge-{status}">
	{STATUS_LABEL[status] ?? status}{#if pfeil}<span aria-hidden="true"> ›</span>{/if}
</span>

<style>
	.badge {
		display: inline-block;
		padding: 0.15rem 0.6rem;
		border-radius: 999px;
		font-size: 0.85rem;
		font-weight: 600;
		white-space: nowrap;
	}
	.badge-offen {
		background: var(--blau-hell);
		color: var(--blau-dunkel);
	}
	.badge-erledigt {
		background: var(--gruen-hell);
		color: var(--gruen);
	}
	.badge-ausgelassen {
		background: var(--grau-status-hell);
		color: var(--grau-status);
	}
</style>
