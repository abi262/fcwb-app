<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import UebungsDetails from '#lib/components/UebungsDetails.svelte';
	import Hueftheben from '#lib/components/Hueftheben.svelte';
	import { HUEFTHEBEN } from '#lib/uebungsvideos.js';

	let { data } = $props();
</script>

<svelte:head>
	<title>Übungsbibliothek · FCWB Rückrunde</title>
</svelte:head>

<AppHeader
	titel="Übungs&shy;bibliothek"
	untertitel="Ziel, Material und Ablauf auf einen Blick"
	zurueckHref={data.vonTrainer ? '/trainer?bereich=planung' : '/training'}
	zurueckText={data.vonTrainer ? 'Zur Planung' : 'Zum Training'}
/>

<main class="inhalt">
	{#if data.gesamt}
		<section class="bereich" aria-labelledby="anleitungen-titel">
			<h2 id="anleitungen-titel">Übungen mit Anleitung</h2>
			<form method="GET" class="filter" role="search" aria-label="Übungen filtern">
				{#if data.vonTrainer}<input type="hidden" name="von" value="trainer" />{/if}
				<div>
					<label for="f-art">Art</label>
					<select id="f-art" name="art" value={data.filter.art}>
						<option value="">Alle</option>
						{#each Object.entries(data.arten) as [id, text] (id)}
							<option value={id}>{text}</option>
						{/each}
					</select>
				</div>
				<div>
					<label for="f-ort">Ort</label>
					<select id="f-ort" name="ort" value={data.filter.ort}>
						<option value="">Alle</option>
						{#each Object.entries(data.orte) as [id, text] (id)}
							<option value={id}>{text}</option>
						{/each}
					</select>
				</div>
				<button class="btn btn-sekundaer">Filtern</button>
			</form>
			<p class="leise ohne-abstand" role="status">
				{data.anleitungen.length} von {data.gesamt} Übungen
				{#if data.filter.art || data.filter.ort}
					· <a href="/uebungen{data.vonTrainer ? '?von=trainer' : ''}">Alle zeigen</a>
				{/if}
			</p>
			<ul class="liste">
				{#each data.anleitungen as u (u.id)}
					<li>
						<details class="karte anleitung">
							<summary>
								<span class="name">{u.name}</span>
								<span class="leise">{u.art} · {u.dauer} Min. · {u.orte}</span>
							</summary>
							<div class="uebung">
								<p class="ohne-abstand"><strong>Ziel:</strong> {u.ziel}</p>
								<p class="ohne-abstand"><strong>Material:</strong> {u.material ?? 'Keines'}</p>
								<p class="ohne-abstand"><strong>So geht’s:</strong></p>
								<ol>
									{#each u.schritte as s (s)}<li>{s}</li>{/each}
								</ol>
								{#if u.hinweis}<p class="ohne-abstand">{u.hinweis}</p>{/if}
								<UebungsDetails uebungId={u.id} schritte={u.schritte} kompakt />
							</div>
						</details>
					</li>
				{/each}
			</ul>
		</section>
	{/if}

	<h2>Kurzübungen mit Video</h2>
	<ul class="liste" aria-label="Kurzübungen mit Video">
		{#each data.uebungen as u (u.id)}
			<li class="karte uebung" id={u.id}>
				<h3>{u.titel}</h3>
				<!-- Text is always there, also when a video is shown -->
				<p class="ohne-abstand">{u.kurztext}</p>
				{#if u.id === HUEFTHEBEN.clip}<Hueftheben />{/if}
				{#if u.video}
					<!-- Clips have no speech or sound (muted); the text above describes the movement -->
					<video
						controls
						muted
						playsinline
						preload="metadata"
						aria-label={`Video: ${u.titel}`}
						poster={u.video.poster}
						width="1920"
						height="1080"
					>
						<source src={u.video.src} type="video/mp4" />
					</video>
				{:else}
					<p class="leise ohne-abstand">{u.hinweis}</p>
				{/if}
			</li>
		{/each}
	</ul>
</main>

<style>
	.ohne-abstand {
		margin: 0;
	}
	.liste {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}
	.uebung {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}
	.bereich {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}
	.filter {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 8.5rem), 1fr));
		align-items: end;
		gap: 0.5rem;
	}
	.filter label {
		display: block;
		margin-bottom: 0.2rem;
		font-weight: 700;
	}
	.filter select {
		width: 100%;
		min-height: 48px;
		padding: 0.5rem 0.7rem;
		border: 1px solid var(--rand);
		border-radius: var(--radius);
		background: var(--flaeche-tief);
		color: var(--text);
		font: inherit;
	}
	.anleitung {
		padding: 0;
	}
	summary {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
		min-height: 56px;
		padding: 0.8rem 1rem;
		cursor: pointer;
	}
	.name {
		color: var(--akzent-text);
		font-weight: 800;
	}
	.anleitung .uebung {
		padding: 0.2rem 1rem 1rem;
	}
	ol {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		margin: 0;
		padding-left: 1.3rem;
	}
	h2,
	h3 {
		margin: 0;
	}
	video {
		width: 100%;
		height: auto;
		border-radius: var(--radius-klein);
		background: #000;
	}
</style>
