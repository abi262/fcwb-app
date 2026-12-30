import { defineEnvVars } from '@sveltejs/kit/env';

// Environment variables used by the app (values come from .env locally and from Netlify in production)
export const variables = defineEnvVars({
	DB_URI: {
		description: 'MongoDB connection string (secret, never commit it)'
	},
	DB_NAME: {
		description:
			'Name of the MongoDB database. Default "fcwbDB" (live data). E2E tests use "fcwbDB_test", Netlify deploy previews "fcwbDB_preview", the production build "fcwbDB_demo" (netlify.toml).',
		// Inlined at build time: Netlify passes variables from netlify.toml only to the build,
		// not to the server function at runtime. So a deploy preview build never uses the live data.
		static: true,
		schema: (value) => {
			const name = (value ?? '').trim() || 'fcwbDB';
			if (!/^[A-Za-z0-9_-]{1,38}$/.test(name)) {
				throw new Error('DB_NAME may only contain letters, digits, "_" and "-".');
			}
			return name;
		}
	},
	TRAINER_CODE: {
		description:
			'ARDOR XI: shared code for the trainer area (secret, at least 8 characters, never commit it). Read at runtime, so it can be set in the Netlify UI. Without it the trainer area stays locked.',
		schema: (value) => (value ?? '').trim() || undefined
	},
	CO_TRAINER_CODE: {
		description:
			'Paket 16: optional second code for the co-trainer (secret, at least 8 characters, different from TRAINER_CODE). Same rights as the trainer; releases show «Co-Trainer». Without it only the trainer can sign in.',
		schema: (value) => (value ?? '').trim() || undefined
	},
	FCWB_HEUTE: {
		description:
			'Optional, for tests only: fixed weekday ("Mo".."So") instead of the real day in Europe/Zurich.',
		schema: (value) => {
			if (!value) return undefined;
			if (!['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].includes(value)) {
				throw new Error('FCWB_HEUTE must be one of Mo, Di, Mi, Do, Fr, Sa, So.');
			}
			return value;
		}
	},
	FCWB_SAISONTAG: {
		description:
			'Optional, for tests only: fixed date ("YYYY-MM-DD") for games and team trainings instead of the real date in Europe/Zurich.',
		schema: (value) => {
			if (!value) return undefined;
			if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
				throw new Error('FCWB_SAISONTAG must be a date like 2027-02-17.');
			}
			return value;
		}
	}
});
