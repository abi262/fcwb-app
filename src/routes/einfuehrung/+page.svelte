<script>
	// Paket 21: introduction in the own demo. Existing building blocks: profile form, goals, Erwachen,
	// figures and player card. Works without JavaScript (every step is a form or a link).
	import AnimeGanz from '#lib/components/AnimeGanz.svelte';
	import CharakterFigur from '#lib/components/CharakterFigur.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import ProfilFormular from '#lib/components/ProfilFormular.svelte';
	import ProfilKarte from '#lib/components/ProfilKarte.svelte';
	import { sperreBeimSenden } from '#lib/formular.js';
	import { profilZuWerten } from '#lib/validation.js';

	let { data, form } = $props();

	let titel = $derived(data.schritte[data.nr - 1].titel);
	let zurueck = $derived(data.schritte[data.nr - 2]?.id ?? null);
</script>

<svelte:head>
	<title>Einführung · {titel} · FCWB Rückrunde</title>
</svelte:head>

{#snippet ueberspringen(text = 'Diesen Schritt überspringen')}
	<form method="POST" action="?/weiter" {@attach sperreBeimSenden()}>
		<input type="hidden" name="von" value={data.schritt} />
		<button class="textknopf" type="submit">{text}</button>
	</form>
{/snippet}

<main class="einfuehrung">
	<header class="kopf">
		<p class="marke">
			<img src="/ardor17/flamme.svg" width="30" height="30" alt="" />ARDOR <i>XI</i>
		</p>
		<form method="POST" action="?/spaeter" {@attach sperreBeimSenden()}>
			<input type="hidden" name="von" value={data.schritt} />
			<button class="textknopf" type="submit">Später weitermachen</button>
		</form>
	</header>

	<div class="fortschritt">
		<p id="fortschritt-text">Einführung · Schritt {data.nr} von {data.schritte.length}</p>
		<progress aria-labelledby="fortschritt-text" value={data.nr} max={data.schritte.length}
		></progress>
	</div>

	{#if form?.allgemein}
		<Meldung typ="fehler" text={form.allgemein} />
	{/if}

	{#if data.schritt === 'willkommen'}
		<div class="szene" aria-hidden="true">
			<CharakterFigur figur={data.figur} ansicht="portrait" effekte={1} />
		</div>
		<h1>Bereit für die Rückrunde</h1>
		<p>
			ARDOR XI zeigt dir jeden Tag, was für dich ansteht: allein, mit der 2. Mannschaft oder als
			Pause.
		</p>
		<dl class="begriffe">
			<div>
				<dt>XP</dt>
				<dd>sammelst du mit Trainingsminuten.</dd>
			</div>
			<div>
				<dt>Saisonpunkte</dt>
				<dd>gibt es für deine Trainingswoche, das Quiz und den Rückblick. Damit kommen Trikots.</dd>
			</div>
		</dl>
		<form method="POST" action="?/weiter" {@attach sperreBeimSenden()}>
			<input type="hidden" name="von" value="willkommen" />
			<button class="btn btn-primaer" type="submit">Los geht’s</button>
		</form>
	{:else if data.schritt === 'profil'}
		<h1>Position und Training</h1>
		<p>Vier kurze Fragen. Du kannst alles später im Profil ändern.</p>
		<ProfilFormular
			werte={form?.werte ?? profilZuWerten(data.profil)}
			fehler={form?.fehler ?? {}}
			action="?/profil"
			knopf="Weiter"
		/>
		{@render ueberspringen()}
		{#if !data.profil}
			<p class="leise">
				Beim Überspringen gelten Beispielangaben: Mittelfeld, zuhause, mittlere Fitness, gemischtes
				Training.
			</p>
		{/if}
	{:else if data.schritt === 'ziel'}
		<h1>Woran willst du wachsen?</h1>
		<p>Wähle ein Ziel. Es ist privat und ändert deinen Trainingsplan nicht.</p>
		<form method="POST" action="?/ziel" class="stapel" {@attach sperreBeimSenden()}>
			<fieldset>
				<legend class="sr-only">Mein Hauptziel</legend>
				<div class="optionen">
					{#each data.ziele as z (z.id)}
						<label class="option">
							<input type="radio" name="ziel" value={z.id} checked={z.id === data.hauptziel} />
							{z.name}
						</label>
					{/each}
				</div>
			</fieldset>
			<button class="btn btn-primaer" type="submit">Weiter</button>
		</form>
		{@render ueberspringen()}
	{:else if data.schritt === 'erwachen'}
		<p class="tag">Freiwillig · ca. 3–5 Minuten</p>
		<h1>Dein Erwachen</h1>
		{#if data.erwachen === 'fertig'}
			<p>Dein Spielertyp steht fest. Als Nächstes siehst du deine Figur.</p>
			<form method="POST" action="?/weiter" {@attach sperreBeimSenden()}>
				<input type="hidden" name="von" value="erwachen" />
				<button class="btn btn-primaer" type="submit">Weiter zur Figur</button>
			</form>
		{:else}
			<p>
				Zwölf Entscheidungen zeigen deinen Spielstil, deine Aura und deinen Titel. Das ist ein
				Spiel, keine Diagnose. Ohne Test fehlen dir keine Punkte.
			</p>
			<a class="btn btn-primaer" href="/erwachen">
				{data.erwachen === 'offen' ? 'Erwachen starten' : 'Erwachen fortsetzen'}
			</a>
			{@render ueberspringen('Ohne Test weiter')}
		{/if}
	{:else if data.schritt === 'figur'}
		<h1>Deine Figur</h1>
		<p>
			Diese Figur wurde dir zugeteilt. Wähle eine andere, wenn sie besser passt. Die Figur ändert
			weder Punkte noch Spielertyp.
		</p>
		<form method="POST" action="?/figur" class="stapel" {@attach sperreBeimSenden()}>
			<fieldset>
				<legend class="sr-only">Figur wählen</legend>
				<div class="figuren">
					{#each data.figuren as f (f.id)}
						<label class="figurwahl">
							<input
								class="sr-only"
								type="radio"
								name="figur"
								value={f.id}
								checked={f.id === data.figur}
							/>
							<span class="sr-only">{f.beschreibung}</span>
							<CharakterFigur figur={f.id} ansicht="portrait" effekte={0} />
						</label>
					{/each}
				</div>
			</fieldset>
			<button class="btn btn-primaer" type="submit">Figur übernehmen</button>
		</form>
		{@render ueberspringen()}
	{:else}
		<h1>Das bist du</h1>
		<ProfilKarte karte={data.karte} level={data.level} effekte={data.effekte} />
		<div class="ganz">
			<AnimeGanz
				figur={data.figur}
				nurVektor={data.profil?.position === 'torwart'}
				kit="E"
				beschreibung="Deine Figur im Basistrikot"
			/>
		</div>
		{#if data.naechstesTrikot}
			<section class="ziel" aria-labelledby="ziel-titel">
				<h2 id="ziel-titel">Dein erstes Ziel</h2>
				<p>
					Trikot «{data.naechstesTrikot.name}»: Dir fehlen noch
					<strong>{data.naechstesTrikot.fehlen} Saisonpunkte</strong>.
				</p>
			</section>
		{/if}
		<p class="leise">
			Deine Woche startet mit einem Beispielplan. In der echten Mannschaft wählt der Trainer den
			Plan.
		</p>
		<form method="POST" action="?/weiter" {@attach sperreBeimSenden()}>
			<input type="hidden" name="von" value="karte" />
			<button class="btn btn-primaer" type="submit">Zu «Heute»</button>
		</form>
	{/if}

	{#if zurueck}
		<a class="textknopf" href="/einfuehrung?schritt={zurueck}">← Zurück</a>
	{/if}
</main>

<style>
	.einfuehrung {
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
		max-width: 520px;
		min-height: 100dvh;
		margin: 0 auto;
		padding: 0 var(--abstand-4) var(--abstand-5);
		background: radial-gradient(ellipse at top, #123365, #070f20 68%);
	}
	.kopf {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0 0.5rem;
		min-height: 56px;
	}
	.marke {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		font:
			italic 900 1.25rem/1 Arial,
			sans-serif;
	}
	.marke i,
	.tag {
		color: var(--eis);
	}
	.tag {
		font-size: var(--schrift-klein);
		font-weight: 800;
	}
	.fortschritt p {
		margin-bottom: 0.35rem;
		font-size: var(--schrift-klein);
		font-weight: 700;
		color: var(--text-leise);
	}
	progress {
		display: block;
		width: 100%;
		height: 8px;
		border: 0;
		border-radius: 99px;
		overflow: hidden;
		appearance: none;
		background: #273d59;
	}
	progress::-webkit-progress-bar {
		background: #273d59;
	}
	progress::-webkit-progress-value {
		background: var(--eis);
	}
	progress::-moz-progress-bar {
		background: var(--eis);
	}
	h1 {
		margin: 0;
		font-size: clamp(1.7rem, 8vw, 2.2rem);
		hyphens: auto;
		overflow-wrap: break-word;
	}
	h2,
	p,
	dl,
	form {
		margin: 0;
	}
	.szene {
		height: min(24vh, 260px);
		border-radius: 18px;
		overflow: hidden;
		background: radial-gradient(ellipse at 60% 30%, #1d5fae, #051026 75%);
	}
	/* a flat crop of the square portrait: start near the top, so the eyes of every figure stay visible */
	.szene :global(.portrait)::after {
		top: 0;
		transform: translate(-50%, -8%);
	}
	.begriffe {
		display: grid;
		gap: 0.5rem;
	}
	.begriffe div,
	.ziel {
		padding: 0.7rem 0.9rem;
		border: 1px solid #304c70;
		border-radius: 12px;
		background: #101e35;
	}
	.begriffe dt {
		font-weight: 800;
		color: var(--eis);
	}
	.begriffe dd {
		margin: 0;
	}
	.stapel {
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}
	form .btn {
		width: 100%;
	}
	fieldset {
		min-width: 0;
		margin: 0;
		padding: 0;
		border: 0;
	}
	.optionen {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 9.5rem), 1fr));
		gap: 0.5rem;
	}
	.option {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		min-height: 48px;
		padding: 0.5rem;
		border: 1px solid var(--rand);
		border-radius: 8px;
		background: var(--weiss);
		cursor: pointer;
		min-width: 0;
		hyphens: auto;
		overflow-wrap: break-word;
	}
	.option:has(input:checked) {
		border: 2px solid var(--blau);
		background: var(--blau-hell);
	}
	.option input {
		flex: none;
		width: 1.2rem;
		height: 1.2rem;
		margin: 0;
		accent-color: var(--blau);
	}
	.figuren {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 0.5rem;
	}
	.figurwahl {
		position: relative;
		aspect-ratio: 3 / 4;
		overflow: hidden;
		border: 2px solid #304c70;
		border-radius: 12px;
		background: #0c203d;
		cursor: pointer;
	}
	.figurwahl:has(input:checked) {
		border-color: var(--eis);
		box-shadow: 0 0 0 2px var(--eis);
	}
	.figurwahl:has(input:checked)::after {
		content: '✓';
		position: absolute;
		right: 4px;
		bottom: 4px;
		width: 1.5rem;
		border-radius: 50%;
		background: var(--eis);
		color: #04101f;
		font-weight: 900;
		text-align: center;
	}
	.figurwahl:has(input:focus-visible) {
		outline: 3px solid var(--auf-farbe);
		outline-offset: 2px;
	}
	.ganz {
		height: min(48vh, 380px);
		width: 100%;
		max-width: 260px;
		margin: 0 auto;
	}
	.textknopf {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		padding: 0;
		border: 0;
		background: none;
		color: var(--akzent-text);
		font: inherit;
		font-weight: 700;
		text-decoration: underline;
		cursor: pointer;
	}
</style>
