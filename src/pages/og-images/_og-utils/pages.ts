import { SITE_DESCRIPTION, SITE_NAME } from '../../../site';

/** A page that gets its own Open Graph image, with the text to put on it. */
export interface OgImagePage {
	/** The page's path, such as `/`. */
	pathname: string;
	title: string;
	description: string;
}

let pages: Promise<OgImagePage[]> | undefined;

/**
 * The pages with their own Open Graph image. `[...page].png.ts` renders an image for each, and
 * `Base.astro` links it from the page; other pages use the home page's.
 */
export function ogImagePages(): Promise<OgImagePage[]> {
	pages ??= Promise.resolve([{ pathname: '/', title: SITE_NAME, description: SITE_DESCRIPTION }]);
	return pages;
}
