// Svelte attachment for <form method="POST">: after submitting, the submit button is disabled and
// shows a waiting text. On a slow phone connection this gives feedback and prevents a second tap
// from sending the form twice. No fetch: the browser still sends the form normally.
// Usage: <form method="POST" action="?/erledigt" {@attach sperreBeimSenden()}>
export function sperreBeimSenden(text = 'Wird gespeichert …') {
	return (form) => {
		let button = null;
		let originalText = '';

		function sperren(event) {
			button = event.submitter ?? form.querySelector('button[type="submit"]');
			if (!button) return;
			originalText = button.textContent;
			// Wait one tick: the browser has to collect the form data before the button is disabled
			setTimeout(() => {
				button.disabled = true;
				button.setAttribute('aria-busy', 'true');
				button.textContent = text;
			});
		}

		// Coming back with the browser's "back" button can show the page from the cache: unlock again
		function entsperren(event) {
			if (!event.persisted || !button) return;
			button.disabled = false;
			button.removeAttribute('aria-busy');
			button.textContent = originalText;
		}

		form.addEventListener('submit', sperren);
		window.addEventListener('pageshow', entsperren);
		return () => {
			form.removeEventListener('submit', sperren);
			window.removeEventListener('pageshow', entsperren);
		};
	};
}
