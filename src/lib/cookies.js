// Cookie names used by the app (no personal data)

// Selected player (id only, no password – prototype, README 4.1.2)
export const SPIELER_COOKIE = 'fcwb_spieler';

// Set by the delete action for 60 seconds, read and removed by the trainer overview
export const GELOESCHT_COOKIE = 'fcwb_geloescht';

// Set by the action "Testdaten zurücksetzen" for 60 seconds, read and removed by the trainer overview
export const ZURUECKGESETZT_COOKIE = 'fcwb_zurueckgesetzt';

// Paket 21: random key of the own demo (httpOnly); the database only knows its hash
export const DEMO_COOKIE = 'fcwb_demo';

// Paket 21: set for 60 seconds when the weekly quiz was really saved, read and removed by the quiz page
export const QUIZ_COOKIE = 'fcwb_quiz_gutschrift';
// Paket 23: the same for the weekly review
export const RUECKBLICK_COOKIE = 'fcwb_rueckblick_gutschrift';

// Paket 30 (R2-6): set for 60 seconds when the training profile was really saved, read and removed by «Heute»
export const PROFIL_COOKIE = 'fcwb_profil_gespeichert';
