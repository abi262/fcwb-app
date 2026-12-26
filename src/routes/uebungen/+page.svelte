<script>
	import AppHeader from '#lib/components/AppHeader.svelte';
	import Hueftheben from '#lib/components/Hueftheben.svelte';
	import { HUEFTHEBEN } from '#lib/uebungsvideos.js';

	let { data } = $props();
</script>

<svelte:head>
	<title>Übungsbibliothek · FCWB Rückrunde</title>
</svelte:head>

<AppHeader
	titel={'Übungs\u00adbibliothek'}
	untertitel="Kurze Übungen für dein privates Training"
	zurueckHref="/"
	zurueckText="Zur Wochenübersicht"
/>

<main class="inhalt">
	<ul class="liste">
		{#each data.uebungen as u (u.id)}
			<li class="karte uebung" id={u.id}>
				<h2>{u.titel}</h2>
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
	h2 {
		margin: 0;
	}
	video {
		width: 100%;
		height: auto;
		border-radius: var(--radius-klein);
		background: #000;
	}
</style>
