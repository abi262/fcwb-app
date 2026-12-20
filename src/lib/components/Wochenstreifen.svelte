<script>
	// ARDOR XI (A3): compact week, seven days with the kind of day (own training, team training, game,
	// pause, free). The text of each day says the same as its colour and icon. The progress text counts
	// compulsory units only and is hidden when there are none (never «0 von 0», finding 08.6).
	import Icon from '#lib/components/Icon.svelte';
	import { WOCHENTAG_LANG } from '#lib/status.js';

	let { tage, stand = null } = $props();

	const ART = {
		training: { text: 'Training', icon: 'training' },
		team: { text: 'Team', icon: 'team' },
		spiel: { text: 'Spiel', icon: 'spiel' },
		pause: { text: 'Pause', icon: 'pause' },
		frei: { text: 'Frei', icon: 'ruhe' }
	};

	const zustand = (t) => (t.erledigt ? ', erledigt' : t.ausgelassen ? ', ausgelassen' : '');
</script>

<section class="streifen" aria-labelledby="streifen-titel">
	<div class="kopf">
		<h2 id="streifen-titel" class="label-klein">Deine Woche</h2>
		{#if stand?.text}<p class="stand">{stand.text}</p>{/if}
	</div>
	<ol class="tage">
		{#each tage as t (t.tag)}
			<li
				class="tag {t.art}"
				class:heute={t.heute}
				class:erledigt={t.erledigt}
				aria-current={t.heute ? 'date' : undefined}
			>
				<span class="sr-only">{WOCHENTAG_LANG[t.tag]}: {ART[t.art].text}{zustand(t)}</span>
				<span class="kurz" aria-hidden="true">{t.tag}</span>
				<span class="icon" aria-hidden="true">
					<Icon name={t.erledigt ? 'haken' : ART[t.art].icon} groesse={16} />
				</span>
				<span class="art" aria-hidden="true">{ART[t.art].text}</span>
			</li>
		{/each}
	</ol>
</section>

<style>
	.streifen {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}
	.kopf {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.25rem 0.75rem;
	}
	.kopf h2 {
		margin: 0;
		font: inherit;
		font-size: 0.72rem;
		font-weight: 800;
		font-style: normal;
	}
	.stand {
		margin: 0;
		font-size: 0.85rem;
		color: var(--text-leise);
	}
	.tage {
		display: grid;
		grid-template-columns: repeat(7, minmax(0, 1fr));
		gap: 0.25rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.tag {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.1rem;
		min-width: 0;
		padding: 0.3rem 0.1rem;
		border: 1px solid var(--rand-leicht);
		border-radius: var(--radius-klein);
		background: #0b1a33;
		color: var(--text-leise);
		font-size: 0.68rem;
	}
	.kurz {
		font-weight: 800;
		color: var(--text);
	}
	.art {
		max-width: 100%;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.training .icon,
	.team .icon {
		color: var(--akzent-text);
	}
	.spiel {
		border-color: var(--kante);
	}
	.spiel .icon {
		color: var(--eis);
	}
	.erledigt {
		border-color: var(--gruen);
	}
	.erledigt .icon {
		color: var(--gruen);
	}
	.heute {
		border-width: 2px;
		border-color: var(--eis);
		background: var(--blau-hell);
	}
</style>
