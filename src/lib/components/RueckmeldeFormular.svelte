<script>
	// ARDOR XI (A5): reply to an appointment: dabei, verspätet (time), unsicher, abwesend (reason).
	// Paket 29: the time is only shown for «Verspätet», the reason only for «Abwesend» (CSS :has, so it works
	// without JavaScript too); the server only uses them for these two answers. The reason is visible to trainers only.
	import { sperreBeimSenden } from '#lib/formular.js';

	let { terminId, antworten, gruende, eigene = null, idPrefix = 'r' } = $props();

	let wahl = $state(null);
	let aktuell = $derived(wahl ?? eigene?.antwort ?? 'dabei');
</script>

<form method="POST" action="?/antworten" class="rueckmeldung" {@attach sperreBeimSenden()}>
	<input type="hidden" name="terminId" value={terminId} />
	<fieldset>
		<legend>Deine Rückmeldung</legend>
		<div class="optionen">
			{#each Object.entries(antworten) as [id, text] (id)}
				<label class="option" class:gewaehlt={aktuell === id}>
					<input
						type="radio"
						name="antwort"
						value={id}
						checked={aktuell === id}
						onchange={() => (wahl = id)}
					/>
					{text}
				</label>
			{/each}
		</div>
	</fieldset>
	<div class="zusatz-felder">
		<label for="{idPrefix}-uhrzeit" class="uhrzeit">
			Ungefähr da um
			<input
				id="{idPrefix}-uhrzeit"
				name="uhrzeit"
				type="time"
				defaultValue={eigene?.uhrzeit ?? ''}
				required={aktuell === 'verspaetet'}
			/>
		</label>
		<label for="{idPrefix}-grund" class="grund">
			Grund (sehen nur die Trainer)
			<select id="{idPrefix}-grund" name="grund" required={aktuell === 'abwesend'}>
				<option value="">Bitte wählen</option>
				{#each Object.entries(gruende) as [id, text] (id)}
					<option value={id} selected={eigene?.grund === id}>{text}</option>
				{/each}
			</select>
		</label>
	</div>
	<button class="btn btn-primaer">Rückmeldung senden</button>
</form>

<style>
	.rueckmeldung {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
	}
	fieldset {
		margin: 0;
		padding: 0;
		border: 0;
		min-width: 0;
	}
	legend {
		font-weight: 800;
		margin-bottom: 0.35rem;
	}
	.optionen {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 8.25rem), 1fr));
		gap: 0.4rem;
	}
	.option {
		display: flex;
		align-items: center;
		gap: 0.45rem;
		min-height: 48px;
		padding: 0 0.7rem;
		border: 1px solid var(--rand);
		border-radius: var(--radius);
		background: var(--flaeche-tief);
		font-weight: 700;
		cursor: pointer;
	}
	.option.gewaehlt {
		border-color: var(--kante);
		background: var(--blau-hell);
	}
	.option input {
		width: 20px;
		height: 20px;
		accent-color: var(--eis);
	}
	.rueckmeldung:not(:has([value='verspaetet']:checked, [value='abwesend']:checked)) .zusatz-felder {
		display: none;
	}
	.zusatz-felder {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 0.5rem;
	}
	.rueckmeldung:not(:has([value='verspaetet']:checked)) .uhrzeit,
	.rueckmeldung:not(:has([value='abwesend']:checked)) .grund {
		display: none;
	}
	.zusatz-felder label {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
		font-weight: 700;
		font-size: 0.9rem;
	}
	input[type='time'],
	select {
		width: 100%;
		min-width: 0;
		min-height: 48px;
		padding: 0.5rem 0.6rem;
		border: 1px solid var(--rand);
		border-radius: var(--radius-klein);
		background: var(--weiss);
		color: var(--text);
		font: inherit;
	}
</style>
