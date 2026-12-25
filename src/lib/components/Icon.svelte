<script>
	// ARDOR XI (A1): decorative line icon. The text next to it names the meaning (never icon only).
	import { ICON_PFADE } from '#lib/components/icons.js';

	let { name, groesse = 20 } = $props();
</script>

<svg
	class="icon"
	viewBox="0 0 24 24"
	width={groesse}
	height={groesse}
	aria-hidden="true"
	focusable="false"
>
	<path d={ICON_PFADE[name] ?? ''} />
</svg>

<style>
	.icon {
		flex: none;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.9;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
</style>
