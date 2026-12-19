// Training timer (README 4.1.10): pure helpers, the page keeps the running state.
// The timer never changes a status by itself: only "Eintragen" saves the actual minutes.

/** "08:05" for 485 seconds (negative values count as 0) */
export function zeitText(sekunden) {
	const s = Math.max(0, Math.floor(Number(sekunden) || 0));
	const min = String(Math.floor(s / 60)).padStart(2, '0');
	const sek = String(s % 60).padStart(2, '0');
	return `${min}:${sek}`;
}

/** Trained minutes to propose in the form: started minutes count, at least 1 */
export function trainierteMinuten(sekunden) {
	const s = Math.max(0, Number(sekunden) || 0);
	return Math.max(1, Math.ceil(s / 60));
}

/** Seconds trained so far: time running minus the paused time (in milliseconds) */
export function laufzeitSekunden({ startMs, jetztMs, pausiertMs = 0, pauseSeitMs = null }) {
	if (!startMs) return 0;
	const offenePause = pauseSeitMs ? jetztMs - pauseSeitMs : 0;
	return Math.max(0, Math.floor((jetztMs - startMs - pausiertMs - offenePause) / 1000));
}
