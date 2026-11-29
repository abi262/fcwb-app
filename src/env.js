import { defineEnvVars } from '@sveltejs/kit/env';

// Environment variables used by the app (values come from .env locally and from Netlify in production)
export const variables = defineEnvVars({
	DB_URI: {}
});
