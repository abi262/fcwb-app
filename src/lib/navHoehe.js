// Svelte attachment for the sticky navigation: passes its real height to the app root, so a page message
// sticks right below it. With large text the navigation wraps and gets higher than the 49 px in app.css.
// Without JavaScript the value of app.css stays. Usage: <nav {@attach navHoeheMelden}>
export function navHoeheMelden(nav) {
	const app = nav.closest('.app');
	const beobachter = new ResizeObserver(() => {
		app?.style.setProperty('--nav-gemessen', `${nav.offsetHeight}px`);
	});
	beobachter.observe(nav);
	return () => beobachter.disconnect();
}
