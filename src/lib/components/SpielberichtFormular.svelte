<script>
	// Paket 23: match report entered after the game. The trainer enters who really started, the
	// substitutions, sendings-off and the final whistle; the minutes are calculated (spielminuten.js, the
	// server checks and calculates again). Goals, substitutions and cards: any number of rows.
	// Paket 29: six numbered steps from the result to the confirmation; a summary shows what is missing.
	// Old reports without a starting eleven stay readable: their minutes are shown as entered by hand.
	import { sperreBeimSenden } from '#lib/formular.js';
	import { spieleDurch } from '#lib/spielminuten.js';

	let { spielId, rev, bericht = null, spieler, vorschlagElf = [] } = $props();

	const KARTEN = { gelb: 'Gelb', gelbrot: 'Gelb-Rot', rot: 'Rot' };
	let nr = 0;
	const zeile = (werte) => ({ nr: nr++, ...werte });
	const einzeln = (art) => (bericht?.ereignisse ?? []).filter((e) => e.art === art);

	// The component is created anew for another game or version ({#key} in the page), so the rows start
	// from the saved report once and then belong to the form.
	function startwerte() {
		const alteTore =
			bericht?.tore ??
			einzeln('tor').map((e, i) => ({
				spielerId: e.spielerId,
				assistId: einzeln('assist')[i]?.spielerId ?? null,
				minute: e.minute ?? null
			}));
		return {
			tore: (alteTore.length ? alteTore : [{}]).map(zeile),
			wechsel: (bericht?.wechsel ?? []).map(zeile),
			karten: (bericht?.karten ?? []).map(zeile),
			standard: einzeln('standard').map(zeile),
			defensiv: einzeln('defensiv').map(zeile),
			elf: bericht?.startelf?.length ? [...bericht.startelf] : [...vorschlagElf],
			ende: bericht?.spielende ?? 90,
			fuer: bericht?.toreFuer ?? null,
			gegen: bericht?.toreGegen ?? null
		};
	}
	const start = startwerte();
	let tore = $state(start.tore);
	let wechsel = $state(start.wechsel);
	let karten = $state(start.karten);
	let standard = $state(start.standard);
	let defensiv = $state(start.defensiv);
	let elf = $state(start.elf);
	let ende = $state(start.ende);
	let fuer = $state(start.fuer);
	let gegen = $state(start.gegen);
	let offeneTore = $derived((fuer ?? 0) - tore.filter((t) => t.spielerId).length);

	const nameVon = (id) => spieler.find((s) => s.id === id)?.name ?? 'Ein Spieler';
	const zahl = (wert) => (wert === '' || wert == null ? null : Number(wert));
	let vorschau = $derived(
		spieleDurch({
			startelf: elf,
			ereignisse: [
				...wechsel
					.filter((w) => w.minute || w.raus || w.rein)
					.map((w) => ({ art: 'wechsel', minute: zahl(w.minute), raus: w.raus, rein: w.rein })),
				...karten
					.filter((k) => k.minute || k.spielerId)
					.map((k) => ({
						art: 'karte',
						minute: zahl(k.minute),
						spielerId: k.spielerId,
						farbe: k.farbe ?? 'gelb'
					}))
			],
			ende: Number(ende),
			name: nameVon
		})
	);
	let handMinuten = $derived(
		!bericht?.startelf?.length && Object.keys(bericht?.minuten ?? {}).length > 0
	);
	const weg = (liste, z) => liste.filter((x) => x.nr !== z.nr);
</script>

{#snippet schritt(nummer, text)}
	<h3 id="schritt-{nummer}"><span class="nr" aria-hidden="true">{nummer}</span>{text}</h3>
{/snippet}

{#snippet auswahl(name, id, label, wert, leer)}
	<label class="sr-only" for={id}>{label}</label>
	<select {id} {name} value={wert ?? ''}>
		<option value="">{leer}</option>
		{#each spieler as s (s.id)}<option value={s.id}>{s.name}</option>{/each}
	</select>
{/snippet}

<form method="POST" action="?/bericht" class="bericht" {@attach sperreBeimSenden()}>
	<input type="hidden" name="spiel" value={spielId} />
	<input type="hidden" name="rev" value={rev} />

	{@render schritt(1, 'Endresultat')}
	<div class="drei">
		<label>
			Tore FCWB
			<input name="toreFuer" type="number" min="0" max="30" required bind:value={fuer} />
		</label>
		<label>
			Gegentore
			<input name="toreGegen" type="number" min="0" max="30" required bind:value={gegen} />
		</label>
		<label>
			Spielende (Min.)
			<input name="spielende" type="number" min="1" max="130" required bind:value={ende} />
		</label>
	</div>

	{@render schritt(2, 'Torschützen und Vorlagen')}
	<fieldset>
		<legend class="sr-only">Tore und Vorlagen</legend>
		{#each tore as z, i (z.nr)}
			<div class="zeile tor">
				<div>
					<label class="sr-only" for="tor-{i}">Tor {i + 1}</label>
					<select id="tor-{i}" name="tor" bind:value={z.spielerId}>
						<option value={undefined}>Torschütze</option>
						{#each spieler as s (s.id)}<option value={s.id}>{s.name}</option>{/each}
					</select>
				</div>
				<div>
					{@render auswahl(
						'tor-assist',
						`assist-${i}`,
						`Vorlage ${i + 1}`,
						z.assistId,
						'Vorlage (frei)'
					)}
				</div>
				<label class="sr-only" for="tor-min-{i}">Minute von Tor {i + 1}</label>
				<input
					id="tor-min-{i}"
					name="tor-minute"
					type="number"
					min="1"
					max="130"
					placeholder="Min."
					defaultValue={z.minute ?? ''}
				/>
				<button
					type="button"
					class="weg"
					aria-label="Tor {i + 1} entfernen"
					onclick={() => (tore = weg(tore, z))}
				>
					×
				</button>
			</div>
		{/each}
		<button type="button" class="btn btn-sekundaer" onclick={() => tore.push(zeile({}))}>
			+ Tor
		</button>
	</fieldset>

	{@render schritt(3, 'Auswechslungen')}
	<details class="unterteil" open={elf.length > 0 && elf.length < 11}>
		<summary>
			<strong>Tatsächliche Startelf</strong> <span class="leise">{elf.length} von 11</span>
		</summary>
		<fieldset class="elf">
			<legend class="sr-only">Tatsächliche Startelf</legend>
			{#each spieler as s (s.id)}
				<label class="haken">
					<input type="checkbox" name="startelf" value={s.id} bind:group={elf} />
					{s.name}
				</label>
			{/each}
		</fieldset>
	</details>

	<fieldset>
		<legend class="sr-only">Auswechslungen</legend>
		{#each wechsel as z, i (z.nr)}
			<div class="zeile wechsel">
				<label class="sr-only" for="w-min-{i}">Minute von Wechsel {i + 1}</label>
				<input
					id="w-min-{i}"
					name="wechsel-minute"
					type="number"
					min="1"
					max="130"
					placeholder="Min."
					bind:value={z.minute}
				/>
				<label class="sr-only" for="w-raus-{i}">Raus bei Wechsel {i + 1}</label>
				<select id="w-raus-{i}" name="wechsel-raus" bind:value={z.raus}>
					<option value={undefined}>Raus</option>
					{#each spieler as s (s.id)}<option value={s.id}>{s.name}</option>{/each}
				</select>
				<label class="sr-only" for="w-rein-{i}">Rein bei Wechsel {i + 1}</label>
				<select id="w-rein-{i}" name="wechsel-rein" bind:value={z.rein}>
					<option value={undefined}>Rein</option>
					{#each spieler as s (s.id)}<option value={s.id}>{s.name}</option>{/each}
				</select>
				<button
					type="button"
					class="weg"
					aria-label="Wechsel {i + 1} entfernen"
					onclick={() => (wechsel = weg(wechsel, z))}
				>
					×
				</button>
			</div>
		{/each}
		<button type="button" class="btn btn-sekundaer" onclick={() => wechsel.push(zeile({}))}>
			+ Wechsel
		</button>
	</fieldset>

	{@render schritt(4, 'Karten und besondere Leistungen')}
	<details class="unterteil" open={karten.length + standard.length + defensiv.length > 0}>
		<summary>
			<strong>Karten und weitere Aktionen</strong> <span class="leise">freiwillig</span>
		</summary>
		<fieldset>
			<legend>Karten</legend>
			{#each karten as z, i (z.nr)}
				<div class="zeile wechsel">
					<label class="sr-only" for="k-min-{i}">Minute von Karte {i + 1}</label>
					<input
						id="k-min-{i}"
						name="karte-minute"
						type="number"
						min="1"
						max="130"
						placeholder="Min."
						bind:value={z.minute}
					/>
					<label class="sr-only" for="k-spieler-{i}">Spieler von Karte {i + 1}</label>
					<select id="k-spieler-{i}" name="karte-spieler" bind:value={z.spielerId}>
						<option value={undefined}>Spieler</option>
						{#each spieler as s (s.id)}<option value={s.id}>{s.name}</option>{/each}
					</select>
					<label class="sr-only" for="k-farbe-{i}">Farbe von Karte {i + 1}</label>
					<select id="k-farbe-{i}" name="karte-farbe" bind:value={z.farbe}>
						{#each Object.entries(KARTEN) as [id, text] (id)}<option value={id}>
								{text}
							</option>{/each}
					</select>
					<button
						type="button"
						class="weg"
						aria-label="Karte {i + 1} entfernen"
						onclick={() => (karten = weg(karten, z))}
					>
						×
					</button>
				</div>
			{/each}
			<button
				type="button"
				class="btn btn-sekundaer"
				onclick={() => karten.push(zeile({ farbe: 'gelb' }))}
			>
				+ Karte
			</button>
		</fieldset>
		{#each [['standard', 'Tore nach Standard', standard], ['defensiv', 'Defensivaktionen', defensiv]] as [art, text, liste] (art)}
			<fieldset>
				<legend>{text}</legend>
				{#each liste as z, i (z.nr)}
					{@render auswahl(art, `${art}-${i}`, `${text} ${i + 1}`, z.spielerId, 'Spieler')}
				{/each}
				<button type="button" class="btn btn-sekundaer" onclick={() => liste.push(zeile({}))}>
					+ {text}
				</button>
			</fieldset>
		{/each}
	</details>

	<section class="minuten" aria-labelledby="schritt-5">
		{@render schritt(5, 'Berechnete Einsatzminuten')}
		{#if vorschau.fehler}
			<p class="warnung" role="status">{vorschau.fehler}</p>
		{:else if vorschau.zuverlaessig}
			<p class="leise">Automatisch berechnet aus Startelf, Wechseln, Karten und Spielende.</p>
			<ul>
				{#each Object.entries(vorschau.minuten) as [id, m] (id)}
					<li><span>{nameVon(id)}</span> <strong>{m}′</strong></li>
				{/each}
			</ul>
		{:else}
			<p class="leise">
				Unbekannt, solange die Startelf nicht elf Spieler hat ({elf.length} gewählt). Das Resultat kannst
				du trotzdem speichern.
			</p>
			{#if handMinuten}
				<p class="leise">Dieser Bericht enthält von Hand eingetragene Minuten:</p>
				<div class="drei">
					{#each spieler.filter((s) => bericht.minuten[s.id] != null) as s (s.id)}
						<label>
							{s.name}
							<input
								name="minuten-{s.id}"
								type="number"
								min="0"
								max="130"
								defaultValue={bericht.minuten[s.id]}
							/>
						</label>
					{/each}
				</div>
			{/if}
		{/if}
	</section>

	{@render schritt(6, 'Zusammenfassung und Bestätigung')}
	<ul class="zusammen" aria-live="polite">
		<li>
			Resultat: <strong>{fuer == null || gegen == null ? 'fehlt noch' : `${fuer}:${gegen}`}</strong>
		</li>
		<li>
			Torschützen: <strong>
				{offeneTore === 0
					? 'vollständig'
					: offeneTore > 0
						? `${offeneTore} noch nicht erfasst`
						: `${-offeneTore} mehr als Tore im Resultat`}
			</strong>
		</li>
		<li>
			Auswechslungen: <strong>{wechsel.length}</strong> · Karten: <strong>{karten.length}</strong>
		</li>
		<li>
			Einsatzminuten: <strong>
				{vorschau.fehler ? 'bitte prüfen' : vorschau.zuverlaessig ? 'berechnet' : 'unbekannt'}
			</strong>
		</li>
	</ul>
	<label class="haken">
		<input type="checkbox" name="bestaetigt" value="ja" checked={bericht?.bestaetigt} />
		Bericht ist geprüft und bestätigt
	</label>
	<button class="btn btn-primaer">Spielbericht speichern</button>
</form>

<style>
	.bericht,
	fieldset,
	.minuten {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
		min-width: 0;
	}
	fieldset {
		margin: 0;
		padding: 0;
		border: 0;
	}
	legend,
	label {
		font-weight: 700;
	}
	legend {
		margin-bottom: 0.35rem;
	}
	h3,
	p {
		margin: 0;
	}
	h3 {
		display: flex;
		align-items: center;
		gap: 0.55rem;
		margin-top: 0.6rem;
		padding-top: 0.8rem;
		border-top: 1px solid var(--rand-leicht);
		font-size: 1.1rem;
	}
	.nr {
		display: grid;
		place-items: center;
		flex: none;
		width: 1.7rem;
		height: 1.7rem;
		border-radius: 50%;
		background: var(--blau);
		color: var(--auf-akzent);
		font-weight: 800;
		font-size: 0.95rem;
	}
	.zusammen {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		margin: 0;
		padding: 0.7rem 0.9rem;
		border-radius: var(--radius);
		background: var(--flaeche-tief);
		list-style: none;
	}
	.drei {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(6.2rem, 1fr));
		gap: 0.5rem;
		align-items: end;
	}
	.drei label {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
		font-size: 0.9rem;
	}
	.zeile {
		display: grid;
		gap: 0.35rem;
		padding: 0.5rem;
		border: 1px solid var(--rand-leicht);
		border-radius: var(--radius);
		background: var(--flaeche-tief);
	}
	/* two lines on the phone: players first, minute and remove button next to each other */
	.tor {
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
	}
	.wechsel {
		grid-template-columns: 4.6rem minmax(0, 1fr) 44px;
	}
	.wechsel select:nth-of-type(2) {
		grid-column: 2;
		grid-row: 2;
	}
	.wechsel .weg {
		grid-column: 3;
		grid-row: 1;
	}
	.weg {
		justify-self: end;
		width: 44px;
		height: 44px;
		border: 1px solid var(--rand);
		border-radius: var(--radius-klein);
		background: none;
		color: var(--text);
		font-size: 1.3rem;
		cursor: pointer;
	}
	.unterteil {
		padding: 0 0.7rem;
		border: 1px solid var(--rand-leicht);
		border-radius: var(--radius);
	}
	.unterteil[open] {
		padding-bottom: 0.7rem;
	}
	.unterteil summary {
		min-height: 48px;
		padding: 0.7rem 0;
		cursor: pointer;
	}
	.unterteil fieldset + fieldset {
		margin-top: 0.8rem;
	}
	.elf {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 9.5rem), 1fr));
		gap: 0 0.5rem;
	}
	.haken {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		min-height: 44px;
		font-weight: 400;
	}
	.haken input {
		flex: none;
		width: 22px;
		height: 22px;
	}
	.minuten {
		padding: 0.75rem;
		border: 1px solid var(--kante);
		border-radius: var(--radius);
		background: var(--flaeche-tief);
	}
	.minuten ul {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 10rem), 1fr));
		gap: 0.2rem 1rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.minuten li {
		display: flex;
		justify-content: space-between;
		gap: 0.5rem;
	}
	.warnung {
		color: var(--gelb);
		font-weight: 700;
	}
	select,
	input:not([type='checkbox']) {
		width: 100%;
		min-width: 0;
		min-height: 46px;
		padding: 0.4rem 0.55rem;
		border: 1px solid var(--rand);
		border-radius: var(--radius-klein);
		background: var(--weiss);
		color: var(--text);
		font: inherit;
		font-weight: 400;
	}
</style>
