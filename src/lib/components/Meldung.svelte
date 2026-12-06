<script>
	import { sperreBeimSenden } from '#lib/formular.js';
	// Feedback message after an action. Success messages can offer "Rückgängig" (undo),
	// which sends a form to the given action and sets the unit back to "offen".
	let {
		text,
		typ = 'erfolg', // "erfolg" | "info" (neutral, e.g. after skipping) | "fehler"
		rueckgaengigId = null,
		rueckgaengigAction = '?/rueckgaengig',
		schliessenHref = null,
		linkHref = null, // optional follow-up link, e.g. "Feedback geben"
		linkText = ''
	} = $props();
</script>

<!-- Longer messages (follow-up link): buttons below the text, so it stays readable -->
<div
	class="meldung meldung-{typ}"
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
			<form method="POST" action={rueckgaengigAction} {@attach sperreBeimSenden('Bitte warten …')}>
				<input type="hidden" name="id" value={rueckgaengigId} />
				<button type="submit" class="link-button">Rückgängig</button>
			</form>
		{/if}
		{#if schliessenHref}
			<a class="schliessen" href={schliessenHref} aria-label="Meldung schliessen">✕</a>
		{/if}
	</div>
</div>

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
		color: var(--blau-dunkel);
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
</style>
