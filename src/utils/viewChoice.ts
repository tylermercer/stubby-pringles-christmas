/** The translations the page has, by language code, the first being the default. */
export const TRANSLATIONS = ['es', 'it'] as const;
/** What the page can show: the English, the translation, or both side by side, the last being the default. */
export const SHOWS = ['english', 'translation', 'both'] as const;

export type Translation = (typeof TRANSLATIONS)[number];
export type Show = (typeof SHOWS)[number];
export interface ViewChoice {
	translation: Translation;
	show: Show;
}

export const DEFAULT_CHOICE: ViewChoice = { translation: 'es', show: 'both' };

const oneOf = <T extends string>(options: readonly T[], value: string | null): T | undefined =>
	options.find((option) => option === value);

/** The choice a link asks for, with `?t=` for the translation and `?show=` for what to show. Values it doesn't know are ignored. */
export function readChoice(search: string): ViewChoice {
	const params = new URLSearchParams(search);
	return {
		translation: oneOf(TRANSLATIONS, params.get('t')) ?? DEFAULT_CHOICE.translation,
		show: oneOf(SHOWS, params.get('show')) ?? DEFAULT_CHOICE.show,
	};
}

/** The query string for a choice, keeping any other parameters. Defaults are left out, so the plain page's link stays plain. */
export function choiceSearch(search: string, choice: ViewChoice): string {
	const params = new URLSearchParams(search);
	params.delete('t');
	params.delete('show');
	if (choice.translation !== DEFAULT_CHOICE.translation) params.set('t', choice.translation);
	if (choice.show !== DEFAULT_CHOICE.show) params.set('show', choice.show);
	const query = params.toString();
	return query ? `?${query}` : '';
}
