<script>
	import { DATENSCHUTZ_HINWEIS } from '#lib/ardor.js';
	import AppHeader from '#lib/components/AppHeader.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import ProfilKarte from '#lib/components/ProfilKarte.svelte';
	import { sperreBeimSenden } from '#lib/formular.js';

	let { data, form } = $props();

	const MELDUNG = {
		spitzname: 'Spitzname gespeichert.',
		leitspruch: 'Leitspruch gespeichert.',
		sichtbarkeit: 'Sichtbarkeit gespeichert.',
		effekte: 'Effekte gespeichert.'
	};
	const EFFEKT_TEXT = [
		'Keine Auren und Kristalle, ruhige Figur.',
		'Leise Aura, kurze Übergänge.',
		'Volle Aura, Geometrie und Kristalle.'
	];
</script>

<svelte:head>
	<title>Privatsphäre & Effekte · Profil · FCWB Rückrunde</title>
</svelte:head>

{#if MELDUNG[data.meldung]}
	<Meldung oben typ="erfolg" text={MELDUNG[data.meldung]} schliessenHref="/profil/sichtbarkeit" />
{/if}

<AppHeader titel="Privatsphäre & Effekte" zurueckHref="/profil" zurueckText="Zum Profil" />

<main class="inhalt">
	<section class="karte" aria-labelledby="spitzname-titel">
		<h2 id="spitzname-titel">Spitzname</h2>
		<form method="POST" action="?/spitzname" novalidate {@attach sperreBeimSenden()}>
			<label class="feld" for="spitzname">Name auf deiner Karte (leer = {data.name})</label>
			<input
				id="spitzname"
				name="spitzname"
				maxlength="20"
				autocomplete="off"
				value={form?.spitzname ?? data.spitzname}
				aria-invalid={form?.fehlerSpitzname ? 'true' : undefined}
				aria-describedby={form?.fehlerSpitzname ? 'spitzname-fehler' : 'spitzname-hilfe'}
			/>
			{#if form?.fehlerSpitzname}
				<p class="fehler" id="spitzname-fehler">{form.fehlerSpitzname}</p>
			{:else}
				<p class="hilfe" id="spitzname-hilfe">
					2 bis 20 Zeichen. Bitte keinen vollen echten Namen.
				</p>
			{/if}
			<button class="btn btn-sekundaer" type="submit">Spitzname speichern</button>
		</form>
	</section>

	<section class="karte" aria-labelledby="leitspruch-titel" id="leitspruch">
		<h2 id="leitspruch-titel">Leitspruch</h2>
		{#if data.typ}
			<form method="POST" action="?/leitspruch" {@attach sperreBeimSenden()}>
				<fieldset>
					<legend>Drei Vorschläge für {data.typ}</legend>
					{#each data.leitsprueche as l, i (l)}
						<label class="wahl">
							<input type="radio" name="leitspruch" value={i} checked={i === data.leitspruch} />
							«{l}»
						</label>
					{/each}
				</fieldset>
				{#if form?.fehlerLeitspruch}<p class="fehler">{form.fehlerLeitspruch}</p>{/if}
				<button class="btn btn-sekundaer" type="submit">Leitspruch speichern</button>
			</form>
		{:else}
			<p>Deine Leitsprüche hängen von deinem Spielertyp ab.</p>
			<a class="btn btn-sekundaer" href="/erwachen">Erwachen starten (freiwillig)</a>
		{/if}
	</section>

	<section class="karte" aria-labelledby="team-titel">
		<h2 id="team-titel">Im Team sichtbar</h2>
		<p>
			Name und Figur sieht das Team immer. Alles andere nur, wenn du es anhakst. Ziele, Rückblicke,
			dein Pakt und Gesundheitsangaben sind nie sichtbar.
		</p>
		<form method="POST" action="?/sichtbarkeit" {@attach sperreBeimSenden()}>
			<fieldset>
				<legend class="sr-only">Felder der Teamkarte</legend>
				{#each data.felder as f (f.id)}
					<label class="wahl">
						<input type="checkbox" name={f.id} value="ja" checked={f.an} />
						<span>
							{f.name}
							<span class="leise">{f.wert ?? 'noch kein Wert'}</span>
						</span>
					</label>
				{/each}
			</fieldset>
			{#if form?.fehlerSichtbarkeit}<p class="fehler">{form.fehlerSichtbarkeit}</p>{/if}
			<button class="btn btn-primaer" type="submit">Sichtbarkeit speichern</button>
		</form>
		<h3>Vorschau: So sieht dich das Team</h3>
		<ProfilKarte karte={data.team} effekte={data.effekte} />
		<p class="hilfe">
			{DATENSCHUTZ_HINWEIS} In dieser Studienversion kann jede Person jeden Beispielspieler wählen. Die
			Auswahl ist kein Zugriffsschutz, darum enthält die App nur Beispieldaten.
		</p>
	</section>

	<section class="karte" aria-labelledby="rangliste-titel">
		<h2 id="rangliste-titel">Rangliste der Woche</h2>
		<p>
			{data.rangliste ? 'Du machst mit.' : 'Du machst nicht mit. Niemand sieht dich in der Liste.'}
		</p>
		<a class="btn btn-sekundaer" href="/team/rangliste">Rangliste ansehen und ändern</a>
	</section>

	<section class="karte" aria-labelledby="effekte-titel">
		<h2 id="effekte-titel">Effekte</h2>
		<form method="POST" action="?/effekte" {@attach sperreBeimSenden()}>
			<fieldset>
				<legend class="sr-only">Stärke der Effekte</legend>
				{#each data.effektNamen as name, i (name)}
					<label class="wahl">
						<input type="radio" name="effekte" value={i} checked={i === data.effekte} />
						<span>{name} <span class="leise">{EFFEKT_TEXT[i]}</span></span>
					</label>
				{/each}
			</fieldset>
			{#if form?.fehlerEffekte}<p class="fehler">{form.fehlerEffekte}</p>{/if}
			<button class="btn btn-sekundaer" type="submit">Effekte speichern</button>
		</form>
		<p class="hilfe">
			Bewegung ganz ausschalten: <a href="/mehr">Einstellungen</a>. Die Einstellung «Bewegung
			reduzieren» deines Handys gilt immer. Die App spielt nie von selbst Musik; einen kurzen Klang
			gibt es nur, wenn du ihn im Erwachen einschaltest.
		</p>
	</section>
</main>

<style>
	h2 {
		margin: 0 0 0.5rem;
	}
	h3 {
		margin: var(--abstand-4) 0 var(--abstand-2);
		font-size: 1rem;
	}
	fieldset {
		margin: 0 0 var(--abstand-3);
		padding: 0;
		border: 0;
	}
	legend {
		margin-bottom: 0.4rem;
		font-weight: 700;
	}
	.feld {
		display: block;
		margin-bottom: 0.35rem;
		font-weight: 700;
	}
	input:not([type]) {
		width: 100%;
		min-height: 48px;
		padding: 0 0.75rem;
		border: 1px solid var(--rand);
		border-radius: var(--radius);
		background: var(--weiss);
		color: var(--text);
		font: inherit;
	}
	.wahl {
		display: flex;
		align-items: center;
		gap: 0.65rem;
		min-height: 48px;
	}
	.wahl input {
		flex: none;
		width: 22px;
		height: 22px;
	}
	.wahl span {
		display: flex;
		flex-direction: column;
	}
	.leise,
	.hilfe {
		color: var(--text-leise);
		font-size: 0.88rem;
	}
	.fehler {
		color: var(--rot);
		font-weight: 600;
	}
</style>
