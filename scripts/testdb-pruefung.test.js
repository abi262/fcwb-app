import { describe, expect, it } from 'vitest';
import {
	istDeployPreview,
	istLokal,
	istProduktionsDemo,
	testDbProblem,
	verlangeTestDb
} from './testdb-pruefung.js';

describe('test database check (Codex review P4)', () => {
	it('accepts only a local MongoDB with the name fcwbDB_test', () => {
		expect(testDbProblem('mongodb://127.0.0.1:27027', 'fcwbDB_test')).toBeNull();
		expect(testDbProblem('mongodb://localhost:27017', 'fcwbDB_test')).toBeNull();
		expect(testDbProblem('mongodb://localhost', 'fcwbDB_test')).toBeNull();
	});

	it('refuses Atlas, other hosts and look-alike host names', () => {
		for (const uri of [
			'mongodb+srv://user:pw@cluster0.example.mongodb.net',
			'mongodb://10.0.0.5:27017',
			'mongodb://localhost.example.com:27017',
			'mongodb://127.0.0.1.evil.net',
			'mongodb://user:pw@127.0.0.1@atlas.example.net'
		]) {
			expect(testDbProblem(uri, 'fcwbDB_test')).toMatch(/nicht auf eine MongoDB/);
		}
	});

	it('refuses every other database name, also other _test names and the live database', () => {
		for (const name of [
			'fcwbDB',
			'fcwbDB_preview',
			'andereDB_test',
			'fcwbDB_TEST',
			'',
			undefined
		]) {
			expect(testDbProblem('mongodb://127.0.0.1:27027', name)).toMatch(/fcwbDB_test/);
		}
	});

	it('stops when a setting is missing and never repeats the connection string', () => {
		expect(testDbProblem('', 'fcwbDB_test')).toMatch(/fehlt/);
		const problem = testDbProblem('mongodb+srv://geheim:pw@x.net', 'fcwbDB_test');
		expect(problem).not.toContain('geheim');
		expect(() => verlangeTestDb({ DB_NAME: 'fcwbDB_test' })).toThrow();
		expect(() =>
			verlangeTestDb({ DB_URI: 'mongodb://127.0.0.1:27027', DB_NAME: 'fcwbDB_test' })
		).not.toThrow();
	});

	it('knows a local connection string', () => {
		expect(istLokal(' mongodb://127.0.0.1:27027/ ')).toBe(true);
		expect(istLokal('mongodb+srv://localhost')).toBe(false);
	});

	it('recognises only the Netlify deploy preview with its own database', () => {
		const env = { NETLIFY: 'true', CONTEXT: 'deploy-preview', DB_NAME: 'fcwbDB_preview' };
		expect(istDeployPreview(env)).toBe(true);
		expect(istDeployPreview({ ...env, CONTEXT: 'production' })).toBe(false);
		expect(istDeployPreview({ ...env, DB_NAME: 'fcwbDB' })).toBe(false);
		expect(istDeployPreview({ DB_NAME: 'fcwbDB_preview' })).toBe(false);
	});

	it('allows the first fill of the separate example database only in the production build', () => {
		const env = { NETLIFY: 'true', CONTEXT: 'production', DB_NAME: 'fcwbDB_demo' };
		expect(istProduktionsDemo(env)).toBe(true);
		expect(istProduktionsDemo({ ...env, DB_NAME: 'fcwbDB' })).toBe(false);
		expect(istProduktionsDemo({ ...env, DB_NAME: 'fcwbDB_preview' })).toBe(false);
		expect(istProduktionsDemo({ ...env, CONTEXT: 'deploy-preview' })).toBe(false);
		expect(istProduktionsDemo({ DB_NAME: 'fcwbDB_demo' })).toBe(false);
	});
});
