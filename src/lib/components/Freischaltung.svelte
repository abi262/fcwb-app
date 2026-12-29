<script>
	// Paket 15: unlock animation of a new kit stage in six steps (1 darken, 2 seal, 3 floating crystals,
	// 4 energy burst, 5 new kit, 6 rank and title). Only with JavaScript (opened after mount), once per rank
	// and player on this device (Paket 29, before: per browser tab), always skippable (button, Escape). With reduced motion (system or the app's setting)
	// the final picture appears at once. No sound, no points: the rank was already reached before.
	// Codex review P5: a native modal <dialog> (formular.js modalDialog): the focus stays inside, the page
	// behind is inert, Escape closes it, and the focus returns to where it was.
	import { onMount } from 'svelte';
	import { modalDialog, sperreBeimSenden } from '#lib/formular.js';
	import CharakterFigur from '#lib/components/CharakterFigur.svelte';
	import Siegel from '#lib/components/Siegel.svelte';

	let { schluessel = '', rang, rangTitel, figur, aura, ecken = 6, effekte = 2 } = $props();

	let offen = $state(false);

	onMount(() => {
		// only a mark on this device; without storage (private mode) the scene is simply shown again
		const name = `ardor-freischaltung:${schluessel}`;
		try {
			if (localStorage.getItem(name) === rang.id) return;
			localStorage.setItem(name, rang.id);
		} catch {
			// shown without the mark
		}
		offen = true;
	});

	function schliessen() {
		offen = false;
	}
</script>

{#if offen}
	<dialog
		class="freischaltung"
		aria-labelledby="freischaltung-titel"
		aria-describedby="freischaltung-text"
		style:--c={rang.farbe}
		{@attach modalDialog(offen, schliessen)}
	>
		<div class="buehne">
			<div class="siegel schritt-2" aria-hidden="true">
				<Siegel {ecken} farbe={rang.farbe} stufe={rang.nr} groesse={260} />
			</div>
			{#if effekte > 0}
				<div class="kristalle schritt-3" aria-hidden="true">
					{#each Array.from({ length: 10 }, (_, i) => i) as i (i)}
						<span style:--i={i} style:--y="{20 + ((i * 37) % 50)}%"></span>
					{/each}
				</div>
				<div class="stoss schritt-4" aria-hidden="true"></div>
			{/if}
			<div class="figur schritt-5">
				<CharakterFigur
					{figur}
					kit={rang.figurKit ?? rang.id}
					aura={{ haupt: aura.farbe, neben: aura.akzent }}
					{effekte}
					beschreibung="Deine Figur im neuen Trikot {rang.name}"
				/>
			</div>
			<div class="text schritt-6">
				<p class="tag">Neue Stufe freigeschaltet</p>
				<h2 id="freischaltung-titel">{rang.id} · {rang.name}</h2>
				<p class="titel">{rangTitel}</p>
				<p class="lore" id="freischaltung-text">{rang.lore}</p>
				<form method="POST" action="?/anlegen" class="wahl" {@attach sperreBeimSenden()}>
					<input type="hidden" name="rang" value={rang.id} />
					<button class="btn btn-primaer">Jetzt anlegen</button>
					<button class="btn btn-sekundaer" type="button" onclick={schliessen}>Später</button>
				</form>
			</div>
		</div>
		<!-- autofocus: the first focus inside the opened dialog (skip at once) -->
		<button class="schliessen" type="button" autofocus onclick={schliessen}> Überspringen </button>
	</dialog>
{/if}

<style>
	.freischaltung {
		position: fixed;
		inset: 0;
		width: 100%;
		max-width: none;
		height: 100%;
		max-height: none;
		margin: 0;
		border: 0;
		z-index: 50;
		place-items: center;
		padding: 1rem;
		background: rgba(2, 6, 15, 0.94);
		color: #fff;
		animation: einblenden 0.5s ease-out both;
	}
	.freischaltung[open] {
		display: grid;
	}
	.freischaltung::backdrop {
		background: rgba(2, 6, 15, 0.6);
	}
	.buehne {
		position: relative;
		display: grid;
		justify-items: center;
		width: min(100%, 420px);
	}
	.siegel {
		position: absolute;
		top: 4%;
		opacity: 0.7;
	}
	.figur {
		position: relative;
		width: min(82%, 320px, 48vh);
	}
	.text {
		position: relative;
		text-align: center;
	}
	.tag {
		margin: 0.4rem 0 0;
		font-size: 0.75rem;
		font-weight: 800;
		letter-spacing: 1.5px;
		text-transform: uppercase;
		color: var(--c);
	}
	h2 {
		margin: 0.2rem 0;
		font-size: 1.9rem;
		font-style: italic;
		font-weight: 900;
		text-transform: uppercase;
	}
	.titel {
		margin: 0;
		color: #ffe096;
		font-weight: 800;
	}
	.lore {
		margin: 0.3rem 0 0;
		color: var(--text-leise);
	}
	.wahl {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.6rem;
		margin-top: 0.9rem;
	}
	.kristalle {
		position: absolute;
		inset: 0;
		pointer-events: none;
	}
	.kristalle span {
		position: absolute;
		left: calc(8% + var(--i) * 9%);
		top: var(--y);
		width: 10px;
		height: 22px;
		background: linear-gradient(180deg, #fff, var(--c));
		clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%);
		animation: schweben 2.6s ease-in-out calc(1.2s + var(--i) * 0.08s) both infinite alternate;
	}
	.stoss {
		position: absolute;
		top: 30%;
		width: 60%;
		aspect-ratio: 1;
		border-radius: 50%;
		background: radial-gradient(circle, #fff 0, var(--c) 30%, transparent 70%);
		opacity: 0;
		animation: stoss 0.9s ease-out 2.2s both;
	}
	.schritt-2 {
		animation: auftauchen 0.8s ease-out 0.5s both;
	}
	.schritt-3 {
		animation: einblenden 0.6s ease-out 1.2s both;
	}
	.schritt-5 {
		animation: auftauchen 0.7s ease-out 2.6s both;
	}
	.schritt-6 {
		animation: auftauchen 0.6s ease-out 3.3s both;
	}
	.schliessen {
		position: absolute;
		top: max(1rem, env(safe-area-inset-top));
		right: 1rem;
		min-height: 44px;
		padding: 0 1rem;
		border: 1px solid var(--rand-leicht);
		border-radius: 12px;
		background: var(--flaeche);
		color: #fff;
		font: inherit;
		font-weight: 700;
	}
	@keyframes einblenden {
		from {
			opacity: 0;
		}
	}
	@keyframes auftauchen {
		from {
			opacity: 0;
			transform: translateY(14px) scale(0.92);
		}
	}
	@keyframes stoss {
		0% {
			opacity: 0;
			transform: scale(0.2);
		}
		40% {
			opacity: 0.9;
		}
		100% {
			opacity: 0;
			transform: scale(1.8);
		}
	}
	@keyframes schweben {
		to {
			transform: translateY(-16px) rotate(12deg);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.freischaltung,
		.freischaltung * {
			animation: none !important;
		}
		.stoss {
			display: none;
		}
	}
	:global(.ohne-bewegung) .freischaltung,
	:global(.ohne-bewegung) .freischaltung * {
		animation: none !important;
	}
	:global(.ohne-bewegung) .stoss {
		display: none;
	}
</style>
