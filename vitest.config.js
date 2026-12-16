import { defineConfig } from 'vitest/config';

// Separate config for unit tests: tests only cover plain JavaScript helpers in src/lib and
// scripts/ (no SvelteKit plugin needed). Imports like '#lib/status.js' resolve via package.json "imports".
export default defineConfig({
	test: {
		include: ['src/**/*.test.js', 'scripts/**/*.test.js'],
		environment: 'node'
	}
});
