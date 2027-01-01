// Svelte attachment for <form method="POST">: after submitting, the submit button is disabled and
// shows a waiting text. On a slow phone connection this gives feedback and prevents a second tap
// from sending the form twice. No fetch: the browser still sends the form normally.
// Usage: <form method="POST" action="?/erledigt" {@attach sperreBeimSenden()}>
export function sperreBeimSenden(text = 'Wird gespeichert …') {
	return (form) => {
		let button = null;
		let original = []; // text and icon of the button

		function sperren(event) {
			button = event.submitter ?? form.querySelector('button[type="submit"]');
			if (!button) return;
			original = [...button.childNodes];
			// Wait one tick: the browser has to collect the form data before the button is disabled
			setTimeout(() => {
				button.disabled = true;
				button.setAttribute('aria-busy', 'true');
				button.replaceChildren(text);
			});
		}

		// Coming back with the browser's "back" button can show the page from the cache: unlock again
		function entsperren(event) {
			if (!event.persisted || !button) return;
			button.disabled = false;
			button.removeAttribute('aria-busy');
			button.replaceChildren(...original);
		}

		form.addEventListener('submit', sperren);
		window.addEventListener('pageshow', entsperren);
		return () => {
			form.removeEventListener('submit', sperren);
			window.removeEventListener('pageshow', entsperren);
		};
	};
}

// Codex review P8: focus the first invalid field after a failed submit, as an attachment instead of
// $effect (project rule: runes $props, $derived, $state; reactive DOM work via attachments like above).
// The attachment runs again whenever `fehler` changes, because it is read when the template creates it:
// pass the error object of the form result, so a second failed submit focuses the field again.
// A radio group (role="radiogroup") or a fieldset cannot take the focus itself: its first input gets it.
// Usage: <form ... {@attach fokusAufFehler(fehler)}>  (fehler: object of field errors, or a number)
export function fokusAufFehler(fehler, selektor = '[aria-invalid="true"]') {
	const anzahl = typeof fehler === 'number' ? fehler : Object.keys(fehler ?? {}).length;
	return (form) => {
		if (!anzahl) return;
		const feld = form.querySelector(selektor);
		const ziel =
			feld?.getAttribute('role') === 'radiogroup' || feld?.tagName === 'FIELDSET'
				? feld.querySelector('input, select, textarea')
				: feld;
		if (!ziel) return;
		ziel.focus();
		// Safari keeps the page at the top when the focus is set while the page is still loading
		const zeigen = () => {
			const { top, bottom } = ziel.getBoundingClientRect();
			if (document.activeElement === ziel && (top < 0 || bottom > window.innerHeight))
				ziel.scrollIntoView({ block: 'center' });
		};
		if (document.readyState === 'complete') return zeigen();
		const nachLaden = () => setTimeout(zeigen);
		window.addEventListener('load', nachLaden, { once: true });
		return () => window.removeEventListener('load', nachLaden);
	};
}

// Codex review P5: a native modal <dialog>. showModal() keeps the focus inside, makes the rest of the
// page inert (not clickable, hidden from screen readers) and closes with Escape. When the dialog
// closes, the focus goes back to where it was before. `beimSchliessen` runs after every close.
// Usage: <dialog aria-labelledby="…" {@attach modalDialog(offen, () => (offen = false))}>
export function modalDialog(offen, beimSchliessen = () => {}) {
	return (dialog) => {
		if (!offen) return;
		const vorher = document.activeElement;
		const geschlossen = () => beimSchliessen();
		dialog.addEventListener('close', geschlossen);
		if (!dialog.open) dialog.showModal();
		return () => {
			dialog.removeEventListener('close', geschlossen);
			if (dialog.open) dialog.close();
			if (vorher instanceof HTMLElement && document.contains(vorher)) vorher.focus();
		};
	};
}
