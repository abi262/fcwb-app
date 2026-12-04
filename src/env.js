import { defineEnvVars } from '@sveltejs/kit/env';

// Environment variables used by the app (values come from .env locally and from Netlify in production)
export const variables = defineEnvVars({
	DB_URI: {
		description: 'MongoDB connection string (secret, never commit it)'
	},
	DB_NAME: {
		description:
			'Name of the MongoDB database. Default "fcwbDB" (live data). E2E tests use "fcwbDB_test", Netlify deploy previews "fcwbDB_preview".',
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
	}
});
