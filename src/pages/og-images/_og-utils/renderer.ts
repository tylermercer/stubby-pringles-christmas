import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { getFileSystemBufferCache } from '../../../lib/cache/BufferCache';
import OgImageRenderer from '../../../lib/og-image/OgImageRenderer';
import { OG_IMAGE_DIMENSIONS } from '@utils/ogImagePath';
import OgImage from './OgImage.astro';
// The template's source goes into each image's cache key, so editing it renders the images again.
import templateSource from './OgImage.astro?raw';

// Satori reads .woff, .ttf and .otf files, so the images use Fontsource's static files, read from
// node_modules when they're rendered at build time. The page itself uses Georgia and system fonts,
// which Satori can't load; Gelasio is drawn to Georgia's measurements.
const require = createRequire(import.meta.url);
const font = (family: string, file: string) => readFileSync(require.resolve(`@fontsource/${family}/files/${file}`));

/**
 * The image's colors: the header's maroon (`--primary` in src/styles/theme.scss, as in light mode),
 * and Radix's Slate for the panel and the text on it. Satori can't read custom properties.
 */
export const OG_IMAGE_COLORS = {
	primary: '#700f26',
	textOnPrimary: '#ffffff',
	background: '#fbfcfd',
	text: '#687076',
};

/**
 * Renders the Open Graph images with OgImage.astro, caching each in assets-cache/og-images (which CI
 * keeps between builds) until its text, the template or its colors change.
 */
const renderer = new OgImageRenderer(getFileSystemBufferCache('og-images', './assets-cache/'), {
	component: OgImage,
	keySlug: 'og',
	dimensions: OG_IMAGE_DIMENSIONS,
	fonts: [
		{ name: 'Figtree', data: font('figtree', 'figtree-latin-700-normal.woff'), weight: 700, style: 'normal' },
		{ name: 'Gelasio', data: font('gelasio', 'gelasio-latin-400-normal.woff'), weight: 400, style: 'normal' },
	],
	images: {},
});

/** The PNG response for one page's image. */
export function renderOgImage({ title, description }: { title: string; description: string }) {
	return renderer.renderOgImage({
		options: { props: { title, description, colors: OG_IMAGE_COLORS, templateSource } },
	});
}
