<!-- Paket 22: mark of the start page as text and SVG (flame in a diamond, like the approved draft) -->
<p class="logo">
	<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
		<g fill="none" stroke="#fff" stroke-width="2.6" stroke-linejoin="round">
			<path d="M50 9 78 28 94 48 50 92 6 48 22 28Z" />
			<path d="M50 9 22 28 28 50 50 92 72 50 78 28ZM6 48l22 2M94 48l-22 2" stroke-width="1.5" />
		</g>
		<path d="M50 0v14M50 86v14M0 48h12M88 48h12" stroke="#41f0ff" stroke-width="1.5" />
		<path
			fill="#05f0ff"
			d="M49 22c10 9 5 17 9 23 3-2 4-5 3-9 9 12 8 28-11 42C32 66 32 53 39 43c0 5 1 7 4 9 5-9 0-18 6-30Z"
		/>
		<path fill="#04102a" d="M50 78c-9-8-9-15-1-24 0 6 6 7 6 13 0 4-2 8-5 11Z" />
	</svg>
	<span class="schrift">
		<span class="name">ARDOR <span class="xi">XI</span></span>
		<span class="team">FCWB · 2. Mannschaft</span>
	</span>
</p>

<style>
	.logo {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		margin: 0;
		color: #fff;
	}
	svg {
		flex: none;
		width: clamp(2.6rem, 15vw, 4.4rem);
	}
	.schrift {
		display: flex;
		flex-direction: column;
		align-items: center;
		min-width: 0;
	}
	.name {
		font:
			italic 900 clamp(1.5rem, 8.6vw, 2.6rem) / 1 Arial,
			Helvetica,
			sans-serif;
		letter-spacing: -0.02em;
	}
	.xi {
		color: #05f0ff;
	}
	.team {
		margin-top: 0.25rem;
		font-size: clamp(0.62rem, 2.6vw, 0.8rem);
		font-weight: 700;
		letter-spacing: 0.22em;
		line-height: 1.2;
		text-align: center;
		text-transform: uppercase;
	}
	@media (prefers-reduced-motion: no-preference) {
		:global(.app:not(.ohne-bewegung)) svg {
			animation: glimmen 1.8s ease-in-out;
		}
	}
	@keyframes glimmen {
		45% {
			filter: drop-shadow(0 0 10px #42ebff);
		}
	}
</style>
