// @ts-check

import { readdirSync } from 'node:fs';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// Keep condition pages out of the sitemap until their notes are written.
const conditionPages = '/blog/bsn-conditions-checklist/';
const written = readdirSync(new URL('./src/content/conditions', import.meta.url)).map((f) =>
	f.replace(/\.mdx?$/, ''),
);
const inSitemap = (/** @type {string} */ page) => {
	const slug = page.split(conditionPages)[1]?.replace(/\/$/, '');
	return !slug || written.includes(slug);
};

// https://astro.build/config
export default defineConfig({
	site: 'https://sagreenxyz.github.io',
	integrations: [mdx(), sitemap({ filter: inSitemap })],
});
