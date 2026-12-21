#!/usr/bin/env node
/**
 * Card thumbnails: each post's first figure, as static files.
 *
 * A listing card shows its thumbnail through <img>, not inlined markup, so
 * that a page of cards does not carry every post's figure in its HTML. An
 * <img> cannot see the page's CSS variables, though, so the theme colours a
 * figure is remapped to (lib/figures.js) are resolved here, once for each
 * mode, from the tokens in app.css. The card shows the copy that matches the
 * reader's mode.
 *
 *   static/thumbs/<slug>-light.svg, static/thumbs/<slug>-dark.svg
 *
 * A raster first figure is copied as it is, for both modes. Runs after
 * build-search-index.mjs, which records each post's first figure.
 */
import { copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { prepareSvg } from '../src/lib/figures.js';

const POSTS_DIR = 'src/posts';
const OUT = 'static/thumbs';

/** The custom properties declared in one block of app.css. */
function tokens(block) {
	return Object.fromEntries(
		[...block.matchAll(/(--[\w-]+):\s*(#[0-9a-fA-F]{3,8})\s*;/g)].map((m) => [m[1], m[2]])
	);
}

const css = await readFile('src/app.css', 'utf8');
const light = tokens(css.slice(css.indexOf(':root {'), css.indexOf('html.dark {')));
const dark = { ...light, ...tokens(css.slice(css.indexOf('html.dark {'))) };

/* What Figure.svelte supplies around an inlined figure, written into the file
   instead: default text colour, and the defaults matplotlib and svglite keep
   in the <style> blocks the pipeline strips. */
const BASE_STYLE = `
	svg { stroke-linejoin: round; stroke-linecap: butt; }
	text, tspan { fill: var(--ink); }
	.svglite :is(line, polyline, polygon, path, rect, circle) {
		fill: none; stroke: var(--ink); stroke-linecap: round; stroke-linejoin: round;
	}
	.svglite text { white-space: pre; }
	.svglite g.glyphgroup path { fill: inherit; stroke: none; }`;

/** Replace every var(--x) with the mode's value for --x. */
function resolve(markup, values) {
	return markup.replace(/var\((--[\w-]+)\)/g, (whole, name) => values[name] ?? whole);
}

/** A standalone SVG for one mode: the prepared figure, colours resolved. */
function thumbnail(prepared, values) {
	const withStyle = prepared.replace(
		/<svg\b([^>]*)>/,
		(_, attrs) =>
			`<svg${attrs.includes('xmlns=') ? attrs : `${attrs} xmlns="http://www.w3.org/2000/svg"`}><style>${BASE_STYLE}</style>`
	);
	return resolve(withStyle, values);
}

const posts = JSON.parse(await readFile('src/lib/posts.data.json', 'utf8'));
await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

let made = 0;
for (const post of posts) {
	if (!post.figure) continue;
	const source = join(POSTS_DIR, post.slug, post.figure);
	const ext = extname(post.figure).toLowerCase();

	if (ext === '.svg') {
		const raw = await readFile(source, 'utf8').catch(() => null);
		if (raw === null) continue; // check-figures.mjs reports missing files
		const prepared = prepareSvg(raw, {}, post.figure, '');
		await writeFile(join(OUT, `${post.slug}-light.svg`), thumbnail(prepared, light));
		await writeFile(join(OUT, `${post.slug}-dark.svg`), thumbnail(prepared, dark));
	} else {
		for (const mode of ['light', 'dark']) {
			await copyFile(source, join(OUT, `${post.slug}-${mode}${ext}`)).catch(() => {});
		}
	}
	made++;
}

console.log(`  thumbnails  : ${made} post(s) -> ${OUT}/`);
