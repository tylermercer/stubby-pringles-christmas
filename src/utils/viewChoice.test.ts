import { describe, expect, it } from 'vitest';
import { choiceSearch, DEFAULT_CHOICE, readChoice } from '@utils/viewChoice';

describe('readChoice', () => {
	it('is Spanish beside the English when the link asks for nothing', () => {
		expect(readChoice('')).toEqual(DEFAULT_CHOICE);
		expect(readChoice('?utm_source=mail')).toEqual({ translation: 'es', show: 'both' });
	});

	it('reads the translation and what to show from the link', () => {
		expect(readChoice('?t=it&show=translation')).toEqual({ translation: 'it', show: 'translation' });
		expect(readChoice('?show=english')).toEqual({ translation: 'es', show: 'english' });
	});

	it('ignores values it does not know', () => {
		expect(readChoice('?t=fr&show=all')).toEqual(DEFAULT_CHOICE);
		expect(readChoice('?t=IT')).toEqual(DEFAULT_CHOICE);
	});
});

describe('choiceSearch', () => {
	it('leaves the defaults out', () => {
		expect(choiceSearch('', DEFAULT_CHOICE)).toBe('');
		expect(choiceSearch('?t=it&show=english', DEFAULT_CHOICE)).toBe('');
	});

	it('names what differs from the defaults', () => {
		expect(choiceSearch('', { translation: 'it', show: 'both' })).toBe('?t=it');
		expect(choiceSearch('', { translation: 'it', show: 'translation' })).toBe('?t=it&show=translation');
	});

	it('keeps other parameters', () => {
		expect(choiceSearch('?utm_source=mail&t=it', { translation: 'es', show: 'english' })).toBe('?utm_source=mail&show=english');
	});

	it('reads back as the same choice', () => {
		for (const translation of ['es', 'it'] as const) {
			for (const show of ['english', 'translation', 'both'] as const) {
				expect(readChoice(choiceSearch('', { translation, show }))).toEqual({ translation, show });
			}
		}
	});
});
