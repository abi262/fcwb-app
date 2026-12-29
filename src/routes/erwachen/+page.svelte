<script>
	// Paket 14 «Das Erwachen» (draft Erwachen.html): cinematic, voluntary start. One step per URL; the
	// server decides what is shown and saves every choice (resumable). «Später» is always possible.
	import { DATENSCHUTZ_HINWEIS } from '#lib/ardor.js';
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import ArdorMarke from '#lib/components/ArdorMarke.svelte';
	import CharakterFigur from '#lib/components/CharakterFigur.svelte';
	import HaltenKnopf from '#lib/components/HaltenKnopf.svelte';
	import MangaSzene from '#lib/components/MangaSzene.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import Siegel from '#lib/components/Siegel.svelte';
	import { sperreBeimSenden } from '#lib/formular.js';

	let { data, form } = $props();

	let farbe = $derived(data.haupt?.farbe ?? '#6eeaff');
	let stufe = $derived(
		Math.min(7, Math.max(0, Number(page.url.searchParams.get('stufe') ?? 0) || 0))
	);
	let mitPakt = $derived(page.url.searchParams.get('pakt') === '1');
	let wiederholung = $derived(page.url.searchParams.get('neu') === 'wiederholung');
	let klangGewuenscht = $derived(page.url.searchParams.get('klang') === '1');
	let figurWahl = $state('');
	let gewaehlteFigur = $derived(figurWahl || data.figur);
	let klang = $state(false);
	// bind:group keeps a choice made before the page is hydrated (a plain checked would reset it)
	let umfangWahl = $derived(data.umfang === 'kurz' || data.beantwortet === 0 ? 'kurz' : 'voll');

	// short chime of the draft (WebAudio, no file, no music): only after the player asked for it
	function klangSpielen() {
		const Ctx = window.AudioContext ?? window.webkitAudioContext;
		if (!Ctx) return;
		const c = new Ctx();
		[220, 330, 440, 554, 660, 880].forEach((f, i) => {
			const o = c.createOscillator();
			const g = c.createGain();
			const t = c.currentTime + i * 0.115;
			o.frequency.value = f;
			o.connect(g);
			g.connect(c.destination);
			g.gain.setValueAtTime(0.036, t);
			g.gain.exponentialRampToValueAtTime(0.0001, t + 1);
			o.start(t);
			o.stop(t + 1);
		});
		setTimeout(() => c.close(), 2000);
	}
	onMount(() => {
		if (data.schritt === 'enthuellung' && klangGewuenscht) klangSpielen();
	});

	const TITEL = {
		start: 'Dein Erwachen',
		geschichte: 'Flutlicht im Regen',
		szene: 'Der Pfiff',
		frage: 'Frage',
		wahl: 'Deine Wahl',
		figur: 'Dein Auftritt',
		pakt: 'Der Pakt des Erwachens',
		enthuellung: 'Enthüllung',
		kraefte: 'Dein Spielertyp',
		evolution: 'Evolution',
		mission: 'Erste Mission',
		spaeter: 'Deine Woche wartet'
	};
	let ohneSpaeter = $derived(
		['enthuellung', 'kraefte', 'evolution', 'mission', 'spaeter'].includes(data.schritt)
	);
</script>

<svelte:head>
	<title>{TITEL[data.schritt]} · Erwachen · ARDOR XI</title>
</svelte:head>

<main class="erwachen" style:--c={farbe}>
	<header class="kopf">
		<a class="marke" href="/"><ArdorMarke /></a>
		{#if ohneSpaeter}
			<span class="tag">FCWB · 2A</span>
		{:else}
			<form method="POST" action="?/spaeter">
				<button class="textknopf" type="submit">Später</button>
			</form>
		{/if}
	</header>

	{#if form?.fehler}
		<Meldung typ="fehler" text={form.fehler} />
	{/if}

	{#if data.schritt === 'start'}
		<MangaSzene art="cover" />
		<div class="ueber">
			<p class="tag">Rückrunde 2027 · FCWB 2A</p>
			<h1 class="gross">Dein Erwachen</h1>
			<h2 class="frage-gross">Welcher Spielertyp steckt in dir?</h2>
			<p>Entdecke deine Persönlichkeit auf dem Platz und schalte deine individuelle Aura frei.</p>
			{#if data.getestet && data.modus !== 'wiederholung'}
				<p>Dein Spielertyp steht fest: <strong>{data.haupt?.name}</strong>.</p>
				<a class="knopf go" href="?schritt=mission">Weiter</a>
			{:else}
				{#if data.beantwortet > 0}
					<a class="knopf go" href="?schritt=frage">
						Weiter bei Frage {Math.min(data.beantwortet + 1, data.anzahl)} von {data.anzahl}
					</a>
				{/if}
				<!-- Paket 22 (T4, T7: too many questions): the short version is preselected -->
				<form method="POST" action="?/umfang" {@attach sperreBeimSenden('Einen Moment …')}>
					<fieldset class="umfang">
						<legend>Wie viele Fragen?</legend>
						<label class="umfangwahl">
							<input type="radio" name="umfang" value="kurz" bind:group={umfangWahl} />
							<span><strong>9 Fragen</strong><br /><span class="klein">Kurz</span></span>
						</label>
						<label class="umfangwahl">
							<input type="radio" name="umfang" value="voll" bind:group={umfangWahl} />
							<span><strong>12 Fragen</strong><br /><span class="klein">Ausführlich</span></span>
						</label>
					</fieldset>
					{#if data.beantwortet > 4}
						<p class="klein">
							Beim Wechsel der Fragenzahl bleiben deine ersten vier Antworten erhalten.
						</p>
					{/if}
					<button
						class="knopf"
						class:go={data.beantwortet === 0}
						type="submit"
						name="weiter"
						value="geschichte"
					>
						Spielertyp entdecken
					</button>
					<button class="textknopf" type="submit" name="weiter" value="fragen">
						Direkt zu den Fragen
					</button>
				</form>
			{/if}
			<p class="klein">
				Freiwillig · jederzeit unterbrechen und fortsetzen · Spielerische Selbsteinschätzung, keine
				Diagnose
			</p>
			<p class="klein">Test, Figur und Pakt geben keine Saisonpunkte und keine XP.</p>
		</div>
	{:else if data.schritt === 'geschichte'}
		<MangaSzene art="bild" panel={0} />
		<h1>Flutlicht im Regen</h1>
		<p>
			Die Hinrunde ist vorbei. Im Tunnel hörst du die Stollen deiner Mannschaft. Der Captain dreht
			sich um. «Was bringst du heute auf den Platz?»
		</p>
		<form method="POST" action="?/geschichte" {@attach sperreBeimSenden('Einen Moment …')}>
			{#each data.absichten as a, i (a)}
				<button class="knopf" type="submit" name="aim" value={i}>{a}</button>
			{/each}
		</form>
	{:else if data.schritt === 'szene'}
		<MangaSzene art="strip" panel={2} />
		<h1>{data.szene ?? 'Der Pfiff ertönt.'}</h1>
		<p>Der Pfiff ertönt. Jetzt zählt dein eigener Weg.</p>
		<a class="knopf go" href="?schritt=frage&frage=1">Spielertyp entdecken</a>
		<p class="klein">{data.anzahl} Fragen, danach siehst du deinen Typ.</p>
		<p>
			Antworte aus dem Bauch heraus. Es gibt kein Richtig oder Falsch. Du kannst jederzeit
			aussteigen.
		</p>
	{:else if data.schritt === 'frage' && data.frage}
		{@const f = data.frage}
		<div class="zeile">
			<span class="tag">Energie · {f.nr - 1} / {data.anzahl}</span>
			<span class="klein">Frage {f.nr} von {data.anzahl}</span>
		</div>
		<div
			class="energie"
			role="progressbar"
			aria-label="Energie"
			aria-valuemin="0"
			aria-valuemax={data.anzahl}
			aria-valuenow={f.nr - 1}
		>
			<div style:width="{((f.nr - 1) / data.anzahl) * 100}%"></div>
		</div>
		{#if data.modus === 'wiederholung'}
			<p class="tag">Wiederholung · Dein Spielertyp {data.haupt?.name} bleibt</p>
		{/if}
		<MangaSzene art="strip" panel={[2, 1, 0][(f.nr - 1) % 3]} />
		<h1 id="frage-titel">{f.titel}</h1>
		<p id="frage-text">{f.text}</p>
		<form
			method="POST"
			action="?/antwort"
			aria-labelledby="frage-titel"
			aria-describedby="frage-text"
			{@attach sperreBeimSenden('Einen Moment …')}
		>
			<input type="hidden" name="frage" value={f.nr} />
			{#each f.optionen as o, i (o)}
				<button
					class="knopf antwort"
					class:gewaehlt={f.gewaehlt === i}
					type="submit"
					name="wert"
					value={i}
					aria-pressed={f.gewaehlt === i}
				>
					<b aria-hidden="true">{'ABCD'[i]}</b>
					<span>{o}</span>
					{#if f.gewaehlt === i}<span class="haken" aria-hidden="true">✓</span>{/if}
				</button>
			{/each}
		</form>
		<p class="klein">Jede Antwort ist gespeichert. Mit «Später» machst du ein andermal weiter.</p>
		{#if f.nr > 1}
			<a class="textknopf" href="?schritt=frage&frage={f.nr - 1}">← Zurück</a>
		{:else if data.modus === 'wiederholung'}
			<form method="POST" action="?/wiederholungAbbrechen">
				<button class="textknopf" type="submit">Wiederholung abbrechen</button>
			</form>
		{:else}
			<a class="textknopf" href="?schritt=start">← Zurück</a>
		{/if}
	{:else if data.schritt === 'wahl' && data.wahl}
		<p class="tag">{data.anzahl} / {data.anzahl} · Energie vollständig</p>
		{#if data.wahl.typen.length}
			<h1>Welcher Typ bist du?</h1>
			<p>
				Deine Antworten passen gleich gut zu mehreren Spielertypen. Wähle den, der sich für dich
				richtig anfühlt.
			</p>
		{:else}
			<h1>Dein Ergebnis ist bereit</h1>
		{/if}
		<form
			method="POST"
			action="?/wahl"
			class="typwahl"
			{@attach sperreBeimSenden('Einen Moment …')}
		>
			{#if !data.wahl.typen.length}
				<button class="knopf go" type="submit">Spielertyp anzeigen</button>
			{/if}
			{#each data.wahl.typen as t (t.id)}
				<button class="knopf typ" type="submit" name="typ" value={t.id} style:--c={t.farbe}>
					<span class="siegel-klein"><Siegel ecken={t.ecken} farbe={t.farbe} /></span>
					<span>
						<strong>{t.name}</strong> · {t.titel}<br />
						<span class="klein">{t.staerke}</span>
					</span>
				</button>
			{/each}
		</form>
	{:else if data.schritt === 'figur'}
		<p class="tag">{data.anzahl} / {data.anzahl} · Energie vollständig</p>
		<h1>Dein Auftritt</h1>
		<p>
			Deine Figur wurde automatisch zugeteilt. Du kannst sie jederzeit wechseln. Sie hängt nicht von
			deinen Antworten ab und verändert deinen Spielertyp nicht.
		</p>
		<form method="POST" action="?/figur" {@attach sperreBeimSenden()}>
			<fieldset class="figuren">
				<legend class="sr-only">Figur wählen</legend>
				{#each data.figuren as fig (fig.id)}
					<label class="figurwahl" class:gewaehlt={gewaehlteFigur === fig.id}>
						<input
							class="sr-only"
							type="radio"
							name="figur"
							value={fig.id}
							checked={gewaehlteFigur === fig.id}
							onchange={() => (figurWahl = fig.id)}
						/>
						<span class="sr-only">{fig.beschreibung}</span>
						<CharakterFigur figur={fig.id} ansicht="portrait" effekte={0} />
					</label>
				{/each}
			</fieldset>
			<details>
				<summary>Eigenes Foto · Ausblick</summary>
				Später könnte ein Foto freiwillig als Vorlage dienen. In dieser Version gibt es keinen Upload,
				keine Gesichtserkennung und keinen externen Bilddienst.
			</details>
			<label class="feld">
				Mein privates Saisonziel
				<select name="ziel">
					{#each data.zielOptionen as z (z.id)}
						<option value={z.id} selected={z.id === data.hauptziel}>{z.name}</option>
					{/each}
				</select>
			</label>
			<p class="klein">{DATENSCHUTZ_HINWEIS}</p>
			<button class="knopf go" type="submit" name="weiter" value="pakt">
				Zum persönlichen Pakt
			</button>
		</form>
		<a class="textknopf" href="?schritt=enthuellung">Ohne Pakt enthüllen</a>
	{:else if data.schritt === 'pakt'}
		<p class="tag">Freiwillig · Nur für dich</p>
		<h1>Der Pakt des Erwachens</h1>
		<section class="box">
			Mein Ziel ist <b>{data.zielOptionen.find((z) => z.id === data.hauptziel)?.name}</b>. Ich
			trainiere freiwillig, stehe meiner Mannschaft bei und nehme mir Zeit für Erholung. Ich bleibe
			ehrlich, auch wenn ein Tag anders läuft als geplant.
			<p>{data.paktSatz}</p>
		</section>
		<form method="POST" action="?/pakt" class="mitte">
			<p class="klein" id="pakt-hinweis">
				3 Sekunden halten (auch mit Enter oder Leertaste) · Keine Biometrie · Symbolische Geste ohne
				Verpflichtung
			</p>
			<HaltenKnopf {farbe} hinweisId="pakt-hinweis">
				<span class="sr-only">Siegel halten, um den Pakt zu besiegeln</span>
				<Siegel ecken={data.haupt?.ecken ?? 6} {farbe} />
			</HaltenKnopf>
			<label class="haken-feld">
				<input type="checkbox" name="klang" value="ja" bind:checked={klang} />
				Klang bei der Enthüllung
			</label>
			<button class="knopf" type="submit" name="art" value="klick">
				Mit einem Klick besiegeln
			</button>
		</form>
		<form method="POST" action="?/ohnePakt">
			<input type="hidden" name="klang" value={klang ? 'ja' : 'nein'} />
			<button class="textknopf" type="submit">Ohne Pakt fortfahren</button>
		</form>
		<p class="klein">
			Bewegung ausschalten kannst du unter <a href="/mehr">Einstellungen</a>. Die Einstellung deines
			Handys gilt immer.
		</p>
	{:else if data.schritt === 'enthuellung'}
		<div class="mitte">
			<p class="tag">
				{wiederholung ? 'Wiederholung' : mitPakt ? 'Pakt besiegelt' : 'Dein Weg · Freiwillig'}
			</p>
			<div class="buehne">
				<div class="enthuellt">
					<CharakterFigur
						figur={data.figur}
						kit={data.kit}
						beschreibung="Deine Figur, Spielertyp {data.haupt?.name}"
						aura={{ haupt: data.haupt?.farbe, neben: data.neben?.farbe }}
						effekte={2}
					/>
				</div>
				{#each Array.from({ length: 14 }, (_, i) => i) as i (i)}
					<span class="splitter" style:--r="{i * 26}deg"></span>
				{/each}
			</div>
			<h1 class="gross">{data.haupt?.name}</h1>
			<p class="tag">{data.haupt?.titel}</p>
			{#if wiederholung}
				<p>
					Dein Spielertyp bleibt {data.haupt?.name}. Deine neuen Antworten haben deine Aura
					angepasst.
				</p>
			{/if}
			<p>«{data.haupt?.leitspruch}»</p>
			{#if klangGewuenscht}
				<button class="textknopf" type="button" onclick={klangSpielen}>Klang abspielen</button>
			{/if}
		</div>
		<a class="knopf go" href="?schritt=mission">Erste Mission ansehen</a>
		<a class="knopf" href="?schritt=kraefte">Mehr über deinen Spielertyp</a>
		<a class="textknopf" href="?schritt=mission">Effekt überspringen</a>
	{:else if data.schritt === 'kraefte'}
		<p class="tag">Spielerische Selbsteinschätzung · keine Diagnose</p>
		<h1>Dein Spielertyp</h1>
		{#if data.haupt}
			{@const t = data.haupt}
			<section class="box" style:--c={t.farbe}>
				<div class="zeile links">
					<span class="abzeichen"><Siegel ecken={t.ecken} farbe={t.farbe} /></span>
					<div>
						<h2>{t.name}</h2>
						{t.titel} · {t.element}
					</div>
				</div>
				<p>{t.staerke}</p>
				<b>Potenzial</b>
				<p>{t.potenzial}</p>
				<details>
					<summary>{t.element} · {t.faehigkeit}</summary>
					{t.geschichte}
					<p>«{t.leitspruch}»</p>
				</details>
			</section>
		{/if}
		{#if data.neben}
			<!-- Paket 29: one visible player type; the second tendency only colours the aura -->
			<details>
				<summary>Mehr zu deiner Aura</summary>
				Deine Aura trägt auch einen Farbton von {data.neben.aura}. Er kommt aus deiner
				zweitstärksten Neigung im Test und ändert deinen Spielertyp nicht.
			</details>
		{/if}
		<a class="knopf go" href="?schritt=evolution&stufe=0">Evolution entdecken</a>
		<a class="knopf" href="?schritt=mission">Zur Mission</a>
	{:else if data.schritt === 'evolution'}
		{@const s = data.stufen[stufe]}
		<p class="tag">Vorschau · Keine echten Punkte</p>
		<h1>{s.id} · {s.name}</h1>
		<div class="evolution" style:filter="drop-shadow(0 0 {stufe * 2}px {farbe})">
			<Siegel ecken={data.haupt?.ecken ?? 6} {farbe} {stufe} />
		</div>
		<nav class="raenge" aria-label="Stufen">
			{#each data.stufen as r, i (r.id)}
				<a
					class="knopf"
					class:gewaehlt={i === stufe}
					aria-current={i === stufe ? 'page' : undefined}
					href="?schritt=evolution&stufe={i}"
				>
					{r.id}
				</a>
			{/each}
		</nav>
		<section class="box">
			<p class="tag">Ab {s.ab} Saisonpunkten</p>
			<h2>{data.haupt?.name} · {s.name}</h2>
			{s.text}
		</section>
		<details>
			<summary>Geheime Form · Hinweis</summary>
			Manchmal zeigt sich der Phönix erst nach einer Pause. Eine Rückkehr braucht keinen Sieg.
		</details>
		<p>
			Die nächste Saison beginnt wieder auf E. Figur, Titel und Erfolge bleiben im Konzept erhalten.
		</p>
		<a class="knopf go" href="?schritt=mission">Zur Mission</a>
	{:else if data.schritt === 'mission'}
		{#if page.url.searchParams.get('meldung') === 'mission'}
			<Meldung typ="info" text="Reflektiert · ohne Punkte. Danke dir." />
		{/if}
		<p class="tag">Heute · Dein Weg</p>
		<h1>{data.haupt?.name} · {data.haupt?.titel}</h1>
		<section class="box">
			<div class="zeile links">
				<span class="portrait">
					<CharakterFigur figur={data.figur} ansicht="portrait" effekte={0} />
				</span>
				<div>
					<p class="tag">Rang {data.rang} · {data.haupt?.element}</p>
					<h2>{data.haupt?.faehigkeit}</h2>
				</div>
			</div>
		</section>
		<section class="box">
			<p class="tag">Erste Mission · Freiwillig</p>
			<h2>{data.zielOptionen.find((z) => z.id === data.hauptziel)?.name}</h2>
			<p>Überlege dir eine Spielsituation, in der du an deinem Ziel arbeiten möchtest.</p>
			{#if data.missionAm}
				<p><strong>✓ Reflektiert · ohne Punkte</strong></p>
			{:else}
				<form method="POST" action="?/mission" {@attach sperreBeimSenden()}>
					<button class="knopf" type="submit">Idee gefunden</button>
				</form>
			{/if}
		</section>
		{#if data.tagesimpuls}
			<p class="tag">Mentor · Tagesimpuls</p>
			<p>{data.tagesimpuls}</p>
		{/if}
		<a class="knopf go" href={data.weiterZu.href}>{data.weiterZu.text}</a>
		<a class="knopf" href="?schritt=kraefte">Spielertyp ansehen</a>
		<a class="knopf" href="?schritt=evolution&stufe=0">Evolution · E bis SSS</a>
		<a class="knopf" href="?schritt=figur">Figur wechseln</a>
		<details>
			<summary>Test wiederholen</summary>
			<p>
				Dein Spielertyp, dein Rang und deine Punkte bleiben erhalten. Nur der Farbton deiner Aura
				kann sich ändern.
			</p>
			<form method="POST" action="?/wiederholen">
				<button class="knopf" type="submit" name="umfang" value="kurz">Kurz mit 9 Fragen</button>
				<button class="knopf" type="submit" name="umfang" value="voll">
					Test wiederholen (12 Fragen)
				</button>
			</form>
		</details>
	{:else if data.schritt === 'spaeter'}
		<p class="tag">FCWB · Rückrunde</p>
		<h1>Deine Woche wartet</h1>
		<p>Du kannst ohne Test und ohne Pakt trainieren. Es gehen keine Punkte verloren.</p>
		<a class="knopf go" href={data.weiterZu.href}>{data.weiterZu.text}</a>
		<a class="knopf" href="/erwachen">Einstieg fortsetzen</a>
		<p class="klein">
			Deine bisherigen Antworten bleiben gespeichert, bis du den Test abschliesst.
		</p>
	{/if}
</main>

<style>
	.erwachen {
		max-width: 460px;
		min-height: 100dvh;
		margin: 0 auto;
		padding: 0 var(--abstand-4) var(--abstand-5);
		background: radial-gradient(ellipse at top, var(--blau-hell), var(--hintergrund) 68%);
		color: #ffffff;
	}
	.kopf,
	.zeile {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
	}
	.kopf {
		min-height: 60px;
	}
	.marke {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		font:
			italic 900 1.25rem/1 Arial,
			sans-serif;
		letter-spacing: -0.5px;
		color: #ffffff;
		text-decoration: none;
	}
	.tag {
		color: var(--c);
	}
	h1,
	.gross {
		margin: 0.55rem 0;
		font:
			italic 900 1.85rem/1.05 Arial,
			sans-serif;
		letter-spacing: -1px;
		text-transform: uppercase;
	}
	.gross {
		font-size: clamp(1.9rem, 9vw, 2.6rem);
	}
	h2 {
		margin: 0.35rem 0;
		font-size: 1.25rem;
	}
	p {
		margin: 0.55rem 0 0.85rem;
		color: var(--text-leise);
	}
	.tag {
		margin: 0;
		font-size: 0.75rem;
		font-weight: 800;
		letter-spacing: 1.5px;
		text-transform: uppercase;
	}
	.klein {
		font-size: 0.82rem;
		color: var(--text-leise);
	}
	.ueber {
		position: relative;
	}
	.knopf {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.75rem;
		width: 100%;
		min-height: 48px;
		margin: 0.35rem 0;
		padding: 0.75rem;
		border: 1px solid var(--rand-leicht);
		border-radius: 13px;
		background: var(--flaeche);
		color: #ffffff;
		font: inherit;
		font-weight: 650;
		text-align: center;
		text-decoration: none;
		cursor: pointer;
	}
	.knopf:hover {
		border-color: var(--eis);
	}
	.knopf:focus-visible,
	.textknopf:focus-visible,
	.figurwahl:focus-within {
		outline: 3px solid #ffffff;
		outline-offset: 2px;
	}
	.go {
		background: var(--knopf-verlauf);
		border-color: var(--blau);
		color: var(--auf-akzent);
	}
	.textknopf {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		padding: 0 0.25rem;
		border: 0;
		background: none;
		color: var(--text-leise);
		font: inherit;
		font-size: 0.92rem;
		text-decoration: underline;
		cursor: pointer;
	}
	.antwort {
		justify-content: flex-start;
		text-align: left;
	}
	.antwort b {
		color: var(--eis);
	}
	.antwort .haken {
		margin-left: auto;
		color: var(--eis);
	}
	.gewaehlt {
		border-color: var(--c);
		box-shadow: inset 0 0 0 1px var(--c);
	}
	.energie {
		height: 5px;
		margin: 0.6rem 0;
		border-radius: 4px;
		background: var(--flaeche);
	}
	.energie div {
		height: 100%;
		border-radius: 4px;
		transition: width var(--dauer-mittel) ease-out;
		background: linear-gradient(90deg, var(--blau), var(--eis));
		box-shadow: 0 0 12px var(--eis);
	}
	.box {
		margin: 0.75rem 0;
		padding: 0.9rem;
		border: 1px solid var(--rand-leicht);
		border-radius: 16px;
		background: var(--flaeche-tief);
		color: var(--text-leise);
	}
	.mitte {
		text-align: center;
	}
	.links {
		justify-content: flex-start;
		gap: 0.9rem;
	}
	.typ {
		justify-content: flex-start;
		text-align: left;
	}
	.siegel-klein {
		flex: none;
		width: 56px;
	}
	.abzeichen {
		flex: none;
		width: 84px;
	}
	.portrait {
		flex: none;
		width: 88px;
		height: 88px;
		overflow: hidden;
		border: 2px solid var(--c);
		border-radius: 18px;
		background: var(--hintergrund);
	}
	.figuren {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 0.45rem;
		margin: 0;
		padding: 0;
		border: 0;
	}
	.figurwahl {
		position: relative; /* keeps the hidden radio inside its own picture */
		display: block;
		aspect-ratio: 1;
		overflow: hidden;
		border: 2px solid var(--rand-leicht);
		border-radius: 14px;
		background: radial-gradient(circle, var(--blau-hell), var(--hintergrund));
		cursor: pointer;
	}
	.figurwahl.gewaehlt {
		border-color: var(--c);
		box-shadow: 0 0 16px color-mix(in srgb, var(--c) 45%, transparent);
	}
	details {
		margin: 0.9rem 0;
		color: var(--text-leise);
	}
	summary {
		min-height: 44px;
		padding: 0.6rem 0;
		color: var(--eis);
		cursor: pointer;
	}
	.umfang {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.6rem;
		min-width: 0;
		margin: 0.4rem 0;
		padding: 0;
		border: 0;
	}
	.umfang legend {
		padding: 0 0 0.4rem;
		font-weight: 700;
	}
	.umfangwahl {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		min-width: 0;
		min-height: 60px;
		padding: 0.5rem 0.7rem;
		border: 1px solid var(--rand-leicht);
		border-radius: 13px;
		background: var(--flaeche);
		line-height: 1.3;
		cursor: pointer;
	}
	.umfangwahl:has(:checked) {
		border-color: var(--c);
		box-shadow: inset 0 0 0 1px var(--c);
	}
	.umfangwahl input {
		flex: none;
		width: 20px;
		height: 20px;
		margin: 0;
		accent-color: var(--eis);
	}
	.feld {
		display: grid;
		gap: 0.35rem;
		margin: 0.75rem 0 0;
		font-weight: 700;
	}
	select {
		min-height: 48px;
		padding: 0 0.75rem;
		border: 1px solid var(--rand-leicht);
		border-radius: 13px;
		background: var(--flaeche);
		color: #ffffff;
		font: inherit;
	}
	.haken-feld {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		min-height: 44px;
		margin-top: 1.4rem;
	}
	.haken-feld input {
		width: 22px;
		height: 22px;
	}
	.buehne {
		position: relative;
		overflow: hidden;
		height: min(62dvh, 420px);
		padding: 1rem 0;
	}
	.enthuellt {
		height: 100%;
		margin: 0 auto;
		max-width: 260px;
	}
	.splitter {
		position: absolute;
		left: 49%;
		top: 45%;
		width: 10px;
		height: 22px;
		background: var(--c);
		clip-path: polygon(45% 0, 100% 80%, 0 100%);
		opacity: 0;
	}
	@media (prefers-reduced-motion: no-preference) {
		.enthuellt {
			animation: aufblitzen 1.3s ease-out;
		}
		.splitter {
			animation: splittern 0.9s ease-out forwards;
		}
	}
	@keyframes aufblitzen {
		from {
			opacity: 0;
			filter: brightness(3);
		}
		to {
			opacity: 1;
		}
	}
	@keyframes splittern {
		from {
			opacity: 1;
			transform: rotate(var(--r)) translateY(0);
		}
		to {
			opacity: 0;
			transform: rotate(var(--r)) translateY(170px);
		}
	}
	.evolution {
		width: 170px;
		margin: 0 auto;
	}
	.raenge {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 0.4rem;
	}
	.raenge .knopf {
		margin: 0;
		padding: 0.5rem;
		font-size: 0.9rem;
	}
	a {
		color: var(--akzent-text);
	}
</style>
