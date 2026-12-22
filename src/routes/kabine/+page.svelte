<script>
	// Paket 15 Kabine (draft Kabine.html): locker room and temple in one. The figure in the equipped kit
	// with main and secondary aura, seal and crystals; season points and rank from the one source
	// (kabine.js). Sub-areas Trikots, Aura, Sammlung as links (work without JavaScript).
	import Meldung from '#lib/components/Meldung.svelte';
	import TrikotKarte from '#lib/components/TrikotKarte.svelte';
	import CharakterFigur from '#lib/components/CharakterFigur.svelte';
	import Siegel from '#lib/components/Siegel.svelte';
	import Unterreiter from '#lib/components/Unterreiter.svelte';
	import Freischaltung from '#lib/components/Freischaltung.svelte';
	import { PUNKTE, PUNKTE_PRO_WOCHE } from '#lib/kabine.js';
	import { sperreBeimSenden } from '#lib/formular.js';

	let { data, form } = $props();

	let prozent = $derived(Math.round((data.punkte / data.punkteMax) * 100));
	let an = $derived(data.ausgeruestet);
	const REITER = [
		{ id: 'trikots', text: 'Trikots' },
		{ id: 'aura', text: 'Aura' },
		{ id: 'sammlung', text: 'Sammlung' }
	];
</script>

<svelte:head>
	<title>Kabine · FCWB Rückrunde</title>
</svelte:head>

{#if data.neuFrei}
	<Freischaltung
		rang={data.neuFrei}
		rangTitel={data.rangTitel}
		figur={data.figur}
		aura={data.aura}
		ecken={data.aura.ecken}
		effekte={data.effekte}
	/>
{/if}

<header class="kopf">
	<a class="zurueck" href="/profil">← Zum Profil</a>
	<p class="marke">ARDOR <span>XI</span></p>
</header>

<main class="inhalt">
	<h1>Kabine</h1>

	{#if form?.fehler}
		<Meldung typ="fehler" text={form.fehler} />
	{:else if data.meldung}
		<Meldung text={data.meldung} schliessenHref="/kabine" />
	{/if}

	<section
		class="raum effekt-{data.effekte}"
		aria-labelledby="raum-titel"
		style:--c={an.farbe}
		style:--aura={data.aura.farbe}
	>
		<div class="licht" aria-hidden="true"></div>
		<div class="siegel" aria-hidden="true">
			<Siegel ecken={data.aura.ecken} farbe={data.aura.farbe} stufe={data.rang.nr} groesse={300} />
		</div>
		{#if data.effekte > 0}
			<div class="kristalle" aria-hidden="true">
				{#each [0, 1, 2, 3, 4, 5] as i (i)}<span style:--i={i}></span>{/each}
			</div>
		{/if}
		<div class="kulisse" aria-hidden="true">
			<CharakterFigur figur={data.figur} ansicht="portrait" effekte={0} />
		</div>
		<div class="figur">
			<CharakterFigur
				figur={data.figur}
				kit={an.id}
				aura={{ haupt: data.aura.farbe, neben: data.aura.akzent }}
				effekte={data.effekte}
				beschreibung="Deine Figur im Trikot {an.name} mit Aura {data.aura.name}"
			/>
		</div>
		<div class="schild">
			<p class="tag">{an.seltenheit} · Angelegt</p>
			<h2 id="raum-titel">{an.id} · {an.name}</h2>
			<p class="lore">{an.lore}</p>
		</div>
	</section>

	<section class="karte stand" aria-labelledby="stand-titel">
		<h2 id="stand-titel" class="sr-only">Saisonstand</h2>
		<p class="ohne-abstand">
			<strong>{data.punkte} von {data.punkteMax} Saisonpunkten</strong> · höchster Rang
			{data.rang.id} «{data.rang.name}» · <span class="rangtitel">{data.rangTitel}</span>
		</p>
		<div
			class="balken"
			role="progressbar"
			aria-label="Saisonpunkte"
			aria-valuemin="0"
			aria-valuemax={data.punkteMax}
			aria-valuenow={data.punkte}
		>
			<span style="width: {prozent}%"></span>
		</div>
		<p class="leise ohne-abstand">
			{#if data.naechster}
				<strong class="bis">
					{data.punkte} von {data.naechster.rang.ab} Punkten bis {data.naechster.rang.name}
				</strong>
				<br />Noch {data.naechster.fehlen} Punkte bis {data.naechster.rang.id} «{data.naechster.rang
					.name}».
			{:else}
				Höchste Stufe erreicht.
			{/if}
		</p>
		<p class="leise ohne-abstand">
			Ein tieferes Trikot anziehen ändert deinen Rang nicht. Die Aura kommt von
			{data.typ ? `${data.typ.name} · ${data.typ.titel}` : 'deinem Spielertyp'}.
		</p>
	</section>

	{#if data.neuFrei}
		<section class="karte neu" aria-labelledby="neu-titel">
			<h2 id="neu-titel">Neu freigeschaltet: {data.neuFrei.id} «{data.neuFrei.name}»</h2>
			<form method="POST" action="?/anlegen" {@attach sperreBeimSenden('Wird angelegt …')}>
				<input type="hidden" name="rang" value={data.neuFrei.id} />
				<button type="submit" class="btn btn-primaer">Jetzt anlegen</button>
			</form>
		</section>
	{/if}

	{#if data.teilbar}
		<section class="karte" aria-labelledby="teilen-titel">
			<h2 id="teilen-titel">Aufstieg mit dem Team teilen?</h2>
			<p class="ohne-abstand">
				Freiwillig. Das Team sieht dann nur: «{data.spielerName} hat Rang {data.teilbar.id}
				«{data.teilbar.name}» erreicht.» Keine Punkte, kein Vergleich.
			</p>
			<form method="POST" action="?/teilen" {@attach sperreBeimSenden('Wird geteilt …')}>
				<input type="hidden" name="rang" value={data.teilbar.id} />
				<button type="submit" class="btn btn-sekundaer">Im Team teilen</button>
			</form>
		</section>
	{/if}

	<Unterreiter reiter={REITER} aktiv={data.bereich} label="Bereiche der Kabine" basis="/kabine" />

	{#if data.bereich === 'trikots'}
		<section aria-labelledby="alle-titel">
			<h2 id="alle-titel">Alle Trikots</h2>
			<ul class="raster">
				{#each data.raenge as r (r.id)}
					<li>
						<TrikotKarte
							rang={r}
							figur={data.figur}
							bild={r.bild}
							gesperrt={!r.frei}
							hinweis={r.id === an.id ? 'Angelegt' : `${r.seltenheit} · Freigeschaltet`}
						/>
						{#if r.frei && r.id !== an.id}
							<form method="POST" action="?/anlegen" {@attach sperreBeimSenden('Wird angelegt …')}>
								<input type="hidden" name="rang" value={r.id} />
								<button type="submit" class="btn btn-sekundaer">Anlegen</button>
							</form>
						{:else if !r.frei}
							<p class="leise ohne-abstand">Noch {r.fehlen} Punkte · {r.rangTitel}</p>
						{/if}
					</li>
				{/each}
			</ul>
			<a class="btn btn-sekundaer show" href="/kabine/trikots">Trikot-Show ansehen</a>
		</section>
	{:else if data.bereich === 'aura'}
		<section class="karte" aria-labelledby="aura-titel">
			<h2 id="aura-titel">Aura</h2>
			<p class="ohne-abstand">
				Jetzt: <strong>{data.aura.name}</strong>{data.aura.nebenName
					? ` mit ${data.aura.nebenName}`
					: ''}. Alle zehn Auren sind frei wählbar, Haupt- und Nebenaura lassen sich kombinieren.
				Die Aura ändert keine Punkte.
			</p>
			<form method="POST" action="?/aura" class="aura-form" {@attach sperreBeimSenden()}>
				<fieldset>
					<legend>Hauptaura</legend>
					<div class="auren">
						{#each data.auren as a (a.id)}
							<label class="aura-wahl" style:--a={a.farbe}>
								<input type="radio" name="haupt" value={a.id} checked={a.id === data.aura.haupt} />
								<span class="punkt" aria-hidden="true"></span>
								<span>{a.name}<small>{a.aura}</small></span>
							</label>
						{/each}
					</div>
				</fieldset>
				<label class="feld">
					<span>Nebenaura</span>
					<select name="neben">
						<option value="keine" selected={!data.aura.neben}>Keine</option>
						{#each data.auren as a (a.id)}
							<option value={a.id} selected={a.id === data.aura.neben}>
								{a.name} · {a.aura}
							</option>
						{/each}
					</select>
				</label>
				<button type="submit" class="btn btn-primaer">Aura speichern</button>
			</form>
		</section>
		<section class="karte" aria-labelledby="effekte-titel">
			<h2 id="effekte-titel">Effekte</h2>
			<form method="POST" action="?/effekte" {@attach sperreBeimSenden()}>
				<fieldset>
					<legend class="sr-only">Stärke der Effekte</legend>
					<div class="stufen">
						{#each data.effektNamen as name, i (name)}
							<label class="stufe">
								<input type="radio" name="effekte" value={i} checked={i === data.effekte} />
								{name}
							</label>
						{/each}
					</div>
				</fieldset>
				<button type="submit" class="btn btn-sekundaer">Effekte speichern</button>
			</form>
			<p class="leise ohne-abstand">
				Bewegung ganz ausschalten: <a href="/mehr">Einstellungen</a>.
			</p>
		</section>
	{:else}
		<section aria-labelledby="sammlung-titel">
			<h2 id="sammlung-titel">Sammlung</h2>
			<p>
				Sondereditionen sind Titel für echte Momente. Die App erfindet keine Erfolge: Eine Edition
				gilt erst, wenn der Trainer sie vergibt. Bis dahin ist sie eine Vorschau.
			</p>
			<ul class="editionen">
				{#each data.sammlung.editionen as e (e.id)}
					<li class:erreicht={e.erreicht}>
						<span class="name">{e.name}</span>
						<span class="zustand">{e.erreicht ? 'Erreicht' : 'Vorschau · noch offen'}</span>
						<span class="leise">{e.bedingung}</span>
					</li>
				{/each}
				<li class="phoenix" class:erreicht={data.sammlung.phoenix.entdeckt}>
					<span class="name">{data.sammlung.phoenix.name}</span>
					<span class="zustand">
						{data.sammlung.phoenix.entdeckt ? 'Entdeckt' : 'Geheim'}
					</span>
					<span class="leise">{data.sammlung.phoenix.hinweis}</span>
				</li>
			</ul>
		</section>
	{/if}

	<section class="karte" aria-labelledby="regeln-titel">
		<h2 id="regeln-titel">So kommst du weiter</h2>
		<ul class="regeln">
			<li>
				{PUNKTE.status} Saisonpunkte für deinen Wochenstatus: erledigt, Ersatzaktivität oder Pause zählen
				gleich viel, einmal pro Woche. «Ausgelassen» gibt keine Statuspunkte und zieht auch keine ab.
			</li>
			<li>
				{PUNKTE.quiz} Punkte für das abgegebene Wochenquiz (auch mit Fehlern) und {PUNKTE.rueckblick}
				Punkte für den gespeicherten Rückblick.
			</li>
			<li>
				Höchstens {PUNKTE_PRO_WOCHE} Punkte pro Woche. Mehr Einheiten in derselben Woche geben keine zusätzlichen
				Saisonpunkte.
			</li>
			<li>
				Saisonpunkte sind getrennt von deinen XP. Ansehen, Anlegen, Aura und Teilen ändern keine
				Punkte. Es gibt keinen Shop und kein Echtgeld.
			</li>
		</ul>
	</section>
</main>

<style>
	.kulisse {
		position: absolute;
		inset: 0 0 0 auto;
		width: 65%;
		pointer-events: none;
		mask-image: linear-gradient(120deg, transparent 16%, #000 72%);
		opacity: 0.36;
		filter: saturate(0.75);
	}

	.kopf {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: var(--abstand-3) var(--abstand-4) 0;
	}
	.zurueck {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		color: var(--akzent-text);
		font-weight: 700;
	}
	.marke {
		margin: 0;
		font-style: italic;
		font-weight: 900;
		letter-spacing: 0.5px;
	}
	.marke span {
		color: #70ebff;
	}
	h1 {
		margin: 0 0 var(--abstand-3);
		font-size: 2rem;
		font-style: italic;
		font-weight: 900;
		text-transform: uppercase;
	}
	.ohne-abstand {
		margin: 0;
	}
	section h2 {
		margin: 0;
	}
	section.karte {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}
	/* the room: dark temple floor, floodlight from above, seal on the back wall */
	.raum {
		position: relative;
		overflow: hidden;
		display: grid;
		justify-items: center;
		aspect-ratio: 1 / 1.12;
		max-height: 620px;
		margin-bottom: var(--abstand-4);
		border: 1px solid #294764;
		border-radius: 18px;
		background:
			radial-gradient(
				ellipse at 50% 92%,
				color-mix(in srgb, var(--aura) 30%, transparent),
				transparent 55%
			),
			linear-gradient(180deg, #102748 0%, #060d1d 70%, #030812 100%);
		color: #fff;
	}
	.licht {
		position: absolute;
		inset: 0 20% auto;
		height: 60%;
		background: linear-gradient(180deg, rgba(255, 255, 255, 0.14), transparent);
		clip-path: polygon(35% 0, 65% 0, 100% 100%, 0 100%);
	}
	.siegel {
		position: absolute;
		top: 4%;
		opacity: 0.55;
	}
	.effekt-0 .siegel {
		opacity: 0.25;
	}
	.figur {
		position: relative;
		width: 52%;
		margin-top: 4%;
	}
	.schild {
		position: absolute;
		inset: auto 0 0;
		padding: 2.5rem 1rem 1rem;
		text-align: center;
		background: linear-gradient(180deg, transparent, rgba(3, 8, 18, 0.92) 45%);
	}
	.schild h2 {
		font-size: 1.6rem;
		font-style: italic;
		font-weight: 900;
		text-transform: uppercase;
	}
	.tag {
		margin: 0;
		font-size: 0.72rem;
		font-weight: 800;
		letter-spacing: 1.5px;
		text-transform: uppercase;
		color: var(--c);
	}
	.lore {
		margin: 0.2rem 0 0;
		color: #c8d6ea;
	}
	.kristalle span {
		position: absolute;
		left: calc(10% + var(--i) * 15%);
		top: calc(18% + var(--i) * 6%);
		width: 9px;
		height: 20px;
		background: linear-gradient(180deg, #fff, var(--aura));
		clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%);
		opacity: 0.8;
		animation: schweben 3.2s ease-in-out calc(var(--i) * -0.5s) infinite alternate;
	}
	.effekt-1 .kristalle span:nth-child(n + 4) {
		display: none;
	}
	@keyframes schweben {
		to {
			transform: translateY(-14px) rotate(10deg);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.kristalle span {
			animation: none;
		}
	}
	:global(.ohne-bewegung) .kristalle span {
		animation: none;
	}
	.stand {
		margin-bottom: var(--abstand-4);
	}
	.rangtitel {
		color: #ffe096;
		font-weight: 700;
	}
	.balken {
		height: 10px;
		border-radius: var(--radius-rund);
		background: var(--blau-hell);
		overflow: hidden;
	}
	.balken span {
		display: block;
		height: 100%;
		background: var(--blau);
	}
	.bis {
		color: var(--akzent-text);
	}
	.neu {
		border-color: var(--gelb);
		background: var(--gold-flaeche);
	}
	.raster {
		list-style: none;
		margin: 0.75rem 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem;
	}
	.raster li {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}
	.show {
		margin-bottom: var(--abstand-4);
	}
	fieldset {
		margin: 0;
		padding: 0;
		border: 0;
	}
	legend {
		margin-bottom: 0.5rem;
		font-weight: 800;
	}
	.auren {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 9.5rem), 1fr));
		gap: 0.5rem;
	}
	.aura-wahl {
		position: relative;
		display: flex;
		align-items: center;
		gap: 0.5rem;
		min-height: 48px;
		padding: 0.4rem 0.6rem;
		border: 1px solid #305781;
		border-radius: 12px;
		background: #11294a;
	}
	.aura-wahl:has(input:checked) {
		border-color: var(--a);
		box-shadow: 0 0 0 1px var(--a);
	}
	.aura-wahl input {
		position: absolute;
		opacity: 0;
		inset: 0;
		margin: 0;
	}
	.aura-wahl:has(input:focus-visible) {
		outline: 3px solid var(--akzent-text);
		outline-offset: 2px;
	}
	.punkt {
		flex: none;
		width: 16px;
		height: 16px;
		border-radius: 50%;
		background: var(--a);
		box-shadow: 0 0 10px var(--a);
	}
	.aura-wahl > span:last-child {
		min-width: 0;
		overflow-wrap: anywhere;
	}
	.aura-wahl small {
		display: block;
		color: var(--text-leise);
	}
	.aura-form {
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
	}
	.feld {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 0.35rem;
		font-weight: 800;
	}
	select {
		width: 100%;
		min-width: 0;
		min-height: 48px;
		padding: 0 0.75rem;
		border: 1px solid var(--rand);
		border-radius: var(--radius);
		background: var(--weiss);
		color: var(--text);
		font: inherit;
	}
	.stufen {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-bottom: 0.75rem;
	}
	.stufe {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		min-height: 44px;
		padding: 0 0.8rem;
		border: 1px solid #305781;
		border-radius: 12px;
		background: #11294a;
	}
	.editionen {
		list-style: none;
		margin: 0 0 var(--abstand-4);
		padding: 0;
		display: grid;
		gap: 0.6rem;
	}
	.editionen li {
		display: grid;
		gap: 0.15rem;
		padding: 0.75rem 0.9rem;
		border: 1px dashed #305781;
		border-radius: 14px;
		background: #0e203b;
	}
	.editionen li.erreicht {
		border-style: solid;
		border-color: #ffe096;
	}
	.editionen .name {
		font-weight: 800;
	}
	.editionen .zustand {
		font-size: 0.75rem;
		font-weight: 800;
		letter-spacing: 1px;
		text-transform: uppercase;
		color: var(--akzent-text);
	}
	.editionen .erreicht .zustand {
		color: #ffe096;
	}
	.leise {
		color: var(--text-leise);
	}
	.regeln {
		margin: 0;
		padding-left: 1.2rem;
	}
</style>
