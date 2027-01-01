<script>
	// Paket 28 (follow-up test, N3: «muss noch wissen was für was ist»): the four values in one place,
	// with the rules of belohnung.js, kabine.js and ovr.js. Used on «Wo finde ich was?» and in the profile.
	const WERTE = [
		{
			name: 'XP und Level',
			text: 'Deine Trainingszeit. 1 Minute gibt 1 XP. Genug XP bringen dich ins nächste Level.'
		},
		{
			name: 'Saisonpunkte, Rang und Trikots',
			text: 'Fürs Dranbleiben, höchstens 40 pro Woche: 20 für deine Trainingswoche (auch bei einer Pause), 10 für das Quiz, 10 für den Rückblick. Damit steigt dein Rang von E bis SSS, und du bekommst neue Trikots. XP zählen dafür nicht.'
		},
		{
			name: 'OVR',
			text: 'Ein Spielwert aus deiner Aktivität in der App. Er misst nicht, wie gut du Fussball spielst.'
		},
		{
			name: 'Einheiten in der Rangliste',
			text: 'Freiwillig. Gezählt wird, wie viele Einheiten aus deinem Wochenplan du geschafft hast.'
		}
	];
</script>

<dl>
	{#each WERTE as w (w.name)}
		<div>
			<dt>{w.name}</dt>
			<dd>{w.text}</dd>
		</div>
	{/each}
</dl>

<style>
	dl {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		margin: 0.6rem 0 0;
	}
	dt {
		font-weight: 800;
	}
	dd {
		margin: 0.1rem 0 0;
	}
</style>
