import prettier from 'eslint-config-prettier';
import path from 'node:path';
import js from '@eslint/js';
import svelte from 'eslint-plugin-svelte';
import { defineConfig, includeIgnoreFile } from 'eslint/config';
import globals from 'globals';

const gitignorePath = path.resolve(import.meta.dirname, '.gitignore');

export default defineConfig([
	includeIgnoreFile(gitignorePath),
	js.configs.recommended,
	svelte.configs.recommended,
	prettier,
	svelte.configs.prettier,
	{
		languageOptions: { globals: { ...globals.browser, ...globals.node } }
	},

	{
		files: ['**/*.svelte', '**/*.svelte.js'],
		languageOptions: { parserOptions: {} }
	},

	{
		rules: {
			// The app is always served from the root (no `paths.base`), and links are plain strings
			// built from route props. resolve() would add noise without changing any URL.
			'svelte/no-navigation-without-resolve': 'off',
			// Allow `const { _id, status, ...rest } = obj` to drop fields on purpose (see db.js)
			'no-unused-vars': ['error', { ignoreRestSiblings: true }]
		}
	},

	{
		// Generated reports of Playwright
		ignores: ['playwright-report/', 'test-results/']
	}
]);
