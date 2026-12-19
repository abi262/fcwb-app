// Setting "Bewegung reduzieren" (page /mehr, README 4.1.12): a cookie, no account needed.
// The system setting "reduce motion" applies anyway (app.css).
export const BEWEGUNG_COOKIE = 'fcwb_bewegung';

export const ohneBewegung = (cookies) => cookies.get(BEWEGUNG_COOKIE) === 'aus';
