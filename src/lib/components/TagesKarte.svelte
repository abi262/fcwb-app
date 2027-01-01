<script>
	// ARDOR XI (A3): main task of «Heute» when it is not a training unit: pause, game day, day before a
	// game, team training, week done, nothing open (neutral, no praise) or a free day. Exactly one card.
	import Icon from '#lib/components/Icon.svelte';
	import { datumKurz } from '#lib/spielplan.js';
	import { TEAMTRAINING_ZEIT } from '#lib/tageslage.js';

	let { lage, trainer = 'Trainer' } = $props();

	const TITEL = {
		pause: 'Pausenwoche',
		spieltag: 'Spieltag',
		spielvortag: 'Morgen ist Spieltag',
		teamtraining: 'Teamtraining',
		erledigt: 'Wochenziel erreicht',
		ausgelassen: 'Nichts mehr offen',
		ruhetag: 'Ruhetag'
	};
	const ICON = {
		pause: 'pause',
		spieltag: 'spiel',
		spielvortag: 'ruhe',
		teamtraining: 'team',
		erledigt: 'haken',
		ausgelassen: 'info',
		ruhetag: 'ruhe'
	};
</script>

<section class="karte tageskarte {lage.art}" aria-labelledby="tag-titel">
	<div class="kopf">
		<span class="symbol"><Icon name={ICON[lage.art]} groesse={26} /></span>
		<div>
			<p class="label-klein">Heute</p>
			<h2 id="tag-titel">{TITEL[lage.art]}</h2>
		</div>
	</div>
	<p class="motivation">{lage.motivation}</p>

	{#if lage.spiel}
		<p class="spiel">
			<strong>{lage.spiel.wettbewerb}</strong>
			{datumKurz(lage.spiel.datum)}, {lage.spiel.zeit} Uhr · {lage.spiel.ort === 'Heim'
				? 'gegen'
				: 'bei'}
			{lage.spiel.gegner}
		</p>
		<a class="btn btn-sekundaer" href="/team?bereich=spieltag">Zum Spieltag</a>
	{/if}
	{#if lage.art === 'teamtraining'}
		<p class="spiel">{TEAMTRAINING_ZEIT} Uhr mit {trainer} · 90 Min.</p>
		<a class="btn btn-sekundaer" href="/team">Schwerpunkt der Woche</a>
	{/if}
	{#if lage.art === 'spielvortag' && lage.einheit}
		<p class="leise klein">
			Deine Einheit «{lage.einheit.titel}» ist noch offen. Verschiebe sie nach dem Spiel oder mache
			heute nur die lockere Kurzversion.
		</p>
		<a class="btn btn-sekundaer" href={`/einheiten/${lage.einheit._id}`}>Einheit ansehen</a>
	{/if}
	{#if lage.art === 'pause'}
		<p class="leise klein">Keine Trainingsaufforderung diese Woche.</p>
	{/if}
</section>

<style>
	.tageskarte {
		display: flex;
		flex-direction: column;
		gap: 0.55rem;
		border-color: var(--kante);
		background:
			linear-gradient(135deg, color-mix(in srgb, var(--kante) 10%, transparent), transparent 38%),
			linear-gradient(160deg, var(--fokus-verlauf), var(--flaeche));
	}
	p,
	h2 {
		margin: 0;
	}
	.kopf {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}
	.symbol {
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		flex: none;
		border-radius: 12px;
		background: var(--blau-hell);
		color: var(--eis);
	}
	.erledigt .symbol {
		background: var(--gruen-hell);
		color: var(--gruen);
	}
	.motivation {
		font-weight: 700;
	}
	.klein {
		font-size: var(--schrift-klein);
	}
</style>
