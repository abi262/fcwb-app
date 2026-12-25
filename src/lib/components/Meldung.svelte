<script>
	import { sperreBeimSenden } from '#lib/formular.js';
	// Feedback message after an action. Success messages can offer "Rückgängig" (undo),
	// which sends a form to the given action and sets the unit back to "offen".
	let {
		text,
		typ = 'erfolg', // "erfolg" | "info" (neutral, e.g. after skipping) | "fehler"
		rueckgaengigId = null,
		rueckgaengigAction = '?/rueckgaengig',
		// P1 (#53): message of the whole page; place it before the page header. It is the first thing on the
		// page and stays at the top while scrolling (on the desktop below the navigation).
		oben = false,
		schliessenHref = null,
		linkHref = null, // optional follow-up link, e.g. "Feedback geben"
		linkText = ''
	} = $props();

	// An error has no address to close it: the button only hides it, so the entered values stay
	let geschlossen = $state(false);
	const mitKnopf = $derived(oben && typ === 'fehler' && !schliessenHref);
</script>

{#if !geschlossen}
	<!-- Longer messages (follow-up link): buttons below the text, so it stays readable -->
	<div
		class="meldung meldung-{typ}"
		class:oben
		class:gestapelt={linkHref}
		role={typ === 'fehler' ? 'alert' : 'status'}
	>
		<div class="inhalt-meldung">
			<p class="text">
				{#if typ === 'fehler'}
					<span aria-hidden="true">⚠️</span>
				{:else if typ === 'erfolg'}
					<span aria-hidden="true">✓</span>
				{/if}
				{text}
			</p>
			{#if linkHref}
				<a class="folgelink" href={linkHref}>{linkText}</a>
			{/if}
		</div>
		<div class="aktionen-zeile">
			{#if rueckgaengigId}
				<form
					method="POST"
					action={rueckgaengigAction}
					{@attach sperreBeimSenden('Bitte warten …')}
				>
					<input type="hidden" name="id" value={rueckgaengigId} />
					<button type="submit" class="link-button">Rückgängig</button>
				</form>
			{/if}
			{#if schliessenHref}
				<!-- the message is also visible further down the page: closing must not jump to the top -->
				<a
					class="schliessen"
					href={schliessenHref}
					data-sveltekit-reset="false"
					aria-label="Meldung schliessen"
				>
					✕
				</a>
			{:else if mitKnopf}
				<button
					type="button"
					class="schliessen"
					aria-label="Meldung schliessen"
					onclick={() => (geschlossen = true)}
				>
					✕
				</button>
			{/if}
		</div>
	</div>
{/if}

<style>
	.meldung {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0.75rem 1rem;
		border-radius: var(--radius);
		border: 1px solid;
	}
	.meldung-erfolg {
		background: var(--gruen-hell);
		border-color: var(--gruen);
	}
	.meldung-info {
		background: var(--grau-status-hell);
		border-color: var(--grau-status);
	}
	.meldung-fehler {
		background: var(--rot-hell);
		border-color: var(--rot);
		color: var(--rot);
	}
	/* full width above the page header; very large text scrolls inside instead of covering the page */
	.oben {
		position: sticky;
		top: var(--nav-oben);
		z-index: 4;
		max-height: 50dvh;
		overflow-y: auto;
		padding: var(--abstand-3) max(var(--abstand-4), calc(50% - 260px + var(--abstand-4)));
		border-width: 0 0 2px;
		border-radius: 0;
		box-shadow: var(--schatten-hoch);
		/* text and close button in the first row, undo and follow-up link side by side below */
		display: grid;
		grid-template-columns: auto minmax(0, 1fr) auto;
		align-items: center;
		gap: 0 var(--abstand-3);
	}
	.oben .inhalt-meldung,
	.oben .aktionen-zeile {
		display: contents;
	}
	.oben .text {
		grid-area: 1 / 1 / 2 / 3;
	}
	.oben .schliessen {
		grid-area: 1 / 3;
	}
	.oben form {
		grid-area: 2 / 1;
	}
	.oben .folgelink {
		grid-area: 2 / 2 / 3 / 4;
	}
	.text {
		margin: 0;
	}
	/* the text takes the free width; the buttons stay on the right */
	.inhalt-meldung {
		flex: 1;
		min-width: 0;
	}
	.gestapelt {
		flex-direction: column;
		align-items: stretch;
	}
	.gestapelt .aktionen-zeile {
		justify-content: flex-end;
	}
	.folgelink {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		font-weight: 600;
	}
	.aktionen-zeile {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		flex-shrink: 0;
	}
	form {
		margin: 0;
	}
	.link-button {
		min-height: 44px;
		padding: 0 0.75rem;
		background: var(--weiss);
		border: 2px solid var(--blau);
		border-radius: 8px;
		color: var(--akzent-text);
		font: inherit;
		font-weight: 700;
		cursor: pointer;
	}
	.schliessen {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-width: 44px;
		min-height: 44px;
		color: var(--text-leise);
		text-decoration: none;
	}
	button.schliessen {
		padding: 0;
		border: 0;
		background: none;
		font: inherit;
		cursor: pointer;
	}
	/* without JavaScript the button cannot work: hide it and let the error scroll away */
	@media (scripting: none) {
		button.schliessen {
			display: none;
		}
		.oben.meldung-fehler {
			position: static;
		}
	}
</style>
