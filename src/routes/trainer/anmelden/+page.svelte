<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import { fokusAufFehler, sperreBeimSenden } from '#lib/formular.js';

	let { data, form } = $props();
</script>

<svelte:head>
	<title>Trainer-Anmeldung · FCWB Rückrunde</title>
</svelte:head>

<AppHeader titel="Trainer-Anmeldung" zurueckHref="/profil" zurueckText="Zum Profil" />

<main class="inhalt">
	<!-- fictional coach, decorative -->
	<img
		class="coach"
		src="/ardor23/trainer.webp"
		alt=""
		width="860"
		height="1075"
		decoding="async"
	/>
	{#if data.angemeldet}
		<section class="karte" aria-labelledby="angemeldet-titel">
			<h2 id="angemeldet-titel">Du bist als {data.angemeldet.name} angemeldet</h2>
			<div class="aktionen">
				<a class="btn btn-primaer" href={data.ziel}>Zum Trainer-Bereich</a>
				<form method="POST" action="?/abmelden" {@attach sperreBeimSenden()}>
					<button class="btn btn-sekundaer">Abmelden</button>
				</form>
			</div>
		</section>
	{:else}
		<p class="ohne-abstand">
			Der Trainer-Bereich ist nur für {data.mitCo ? 'Trainer und Co-Trainer' : 'Trainer'}. Gib den
			Code ein, den du vom Verein erhalten hast{data.mitCo
				? ': Trainer und Co-Trainer haben je einen eigenen Code und dieselben Rechte'
				: ''}. Spieler brauchen keinen Code.
		</p>
		{#if !data.eingerichtet}
			<Meldung typ="fehler" text="Der Trainer-Code ist auf diesem Server nicht eingerichtet." />
		{/if}
		{#if form?.fehler}
			<Meldung typ="fehler" text={form.fehler} />
		{/if}
		<form
			method="POST"
			action="?/anmelden"
			class="karte formular"
			{@attach sperreBeimSenden()}
			{@attach fokusAufFehler(form?.fehler ? 1 : 0)}
		>
			<input type="hidden" name="ziel" value={form?.ziel ?? data.ziel} />
			<label for="code">Trainer-Code</label>
			<input
				id="code"
				name="code"
				type="password"
				autocomplete="current-password"
				required
				maxlength="200"
				aria-invalid={form?.fehler ? 'true' : undefined}
				aria-describedby={form?.fehler ? 'code-hinweis' : undefined}
			/>
			{#if form?.fehler}<p id="code-hinweis" class="sr-only">{form.fehler}</p>{/if}
			<button class="btn btn-primaer">Anmelden</button>
		</form>
		<p class="leise ohne-abstand">
			Die Anmeldung gilt 12 Stunden auf diesem Gerät. Danach fragt die App den Code erneut.
		</p>
	{/if}
</main>

<style>
	.coach {
		display: block;
		width: 100%;
		height: 200px;
		object-fit: cover;
		object-position: 50% 12%;
		border-radius: var(--radius-gross);
		mask-image: linear-gradient(#000 70%, transparent);
	}
	.ohne-abstand {
		margin: 0;
	}
	.formular {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
	}
	label {
		font-weight: 800;
	}
	input {
		min-height: 48px;
		padding: 0.6rem 0.8rem;
		border: 1px solid var(--rand);
		border-radius: var(--radius);
		background: var(--flaeche-tief);
		color: var(--text);
		font: inherit;
	}
</style>
