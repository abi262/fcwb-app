<script>
	// Paket 22 (T3, T7: «wo was ist»): orientation on request only. It never opens by itself and does not
	// change the order of «Heute».
	import AppHeader from '#lib/components/AppHeader.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import ZahlenErklaert from '#lib/components/ZahlenErklaert.svelte';

	const BEREICHE = [
		{
			name: 'Heute',
			icon: 'heute',
			text: 'Was jetzt ansteht und deine Woche',
			ziele: [
				['/', 'Deine nächste Einheit'],
				['/woche/quiz', 'Wochenquiz'],
				['/woche/rueckblick', 'Wochenrückblick']
			]
		},
		{
			name: 'Training',
			icon: 'training',
			text: 'Kalender, Saisonreise und Übungen',
			ziele: [
				['/training', 'Trainingswoche und Kalender'],
				['/training/saisonreise', 'Saisonreise'],
				['/uebungen', 'Übungen mit Anleitung']
			]
		},
		{
			name: 'Team',
			icon: 'team',
			text: 'Spiele, Aufgebot und Mitspieler',
			ziele: [
				['/team', 'Team und nächstes Spiel'],
				['/team/rangliste', 'Rangliste der Woche (freiwillig)'],
				['/team/spielplan', 'Spielplan und Tabelle']
			]
		},
		{
			name: 'Profil',
			icon: 'profil',
			text: 'Deine Figur und dein Fortschritt',
			ziele: [
				['/profil', 'Figur und Trainingsprofil'],
				['/kabine', 'Trikots und Saisonpunkte'],
				['/fortschritt', 'XP, Serie und Abzeichen'],
				['/mehr', 'Einstellungen']
			]
		}
	];
</script>

<svelte:head>
	<title>Wo finde ich was? · FCWB Rückrunde</title>
</svelte:head>

<AppHeader titel="Wo finde ich was?" zurueckHref="/" zurueckText="Zur Wochenübersicht" />

<main class="inhalt">
	{#each BEREICHE as b (b.name)}
		<section class="karte" aria-labelledby="bereich-{b.name}">
			<div class="kopf">
				<span class="symbol"><Icon name={b.icon} groesse={24} /></span>
				<div>
					<h2 id="bereich-{b.name}">{b.name}</h2>
					<p class="leise">{b.text}</p>
				</div>
			</div>
			<ul>
				{#each b.ziele as [href, text] (href)}
					<li><a {href}>{text}<Icon name="pfeil" groesse={16} /></a></li>
				{/each}
			</ul>
		</section>
	{/each}

	<section class="karte" aria-labelledby="zahlen-titel">
		<h2 id="zahlen-titel">Was bedeuten die Zahlen?</h2>
		<ZahlenErklaert />
	</section>

	<section class="karte" aria-labelledby="wochen-titel">
		<h2 id="wochen-titel">Zwei Wochenzahlen</h2>
		<dl>
			<dt>Trainingsplan</dt>
			<dd>Dein persönlicher Plan. Er zählt ab deiner ersten Trainingswoche.</dd>
			<dt>Saisonwoche</dt>
			<dd>Die Rückrunde des Teams, 12 Wochen vom 18. Januar bis 11. April 2027.</dd>
		</dl>
		<p class="leise">Beide Zahlen dürfen verschieden sein.</p>
	</section>
</main>

<style>
	.kopf {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}
	.symbol {
		display: grid;
		place-items: center;
		flex: none;
		width: 44px;
		height: 44px;
		border-radius: var(--radius);
		background: var(--blau-hell);
		color: var(--eis);
	}
	h2,
	p {
		margin: 0;
	}
	ul {
		margin: 0.6rem 0 0;
		padding: 0;
		list-style: none;
	}
	li + li {
		border-top: 1px solid var(--rand-leicht);
	}
	li a {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		min-height: 48px;
		font-weight: 600;
		text-decoration: none;
	}
	li a:hover {
		text-decoration: underline;
	}
	dl {
		margin: 0.5rem 0;
	}
	dt {
		font-weight: 800;
	}
	dd {
		margin: 0 0 0.5rem;
	}
</style>
