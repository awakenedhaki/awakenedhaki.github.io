#!/usr/bin/env node
/**
 * Build guard: refuse to build while an app's privacy policy still has a
 * [PLACEHOLDER] in it, such as an undecided date.
 *
 * Every push to main publishes the site, and Google Play links to these
 * pages, so an unfinished one must not get that far. To look at an
 * unfinished policy use `npm run dev`, or `npx vite build`, which skips the
 * prebuild hooks.
 *
 * Runs automatically via the `prebuild` npm lifecycle hook.
 */
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const DIR = 'src/lib/apps';
const GAP = /\[[A-Z]{2,}(?: [A-Z]+)*\]/g;

const files = (await readdir(DIR, { recursive: true })).filter((f) => /\.(md|js|svelte)$/.test(f));

const gaps = [];
for (const file of files) {
	const lines = (await readFile(join(DIR, file), 'utf8')).split('\n');
	lines.forEach((line, i) => {
		// Comments may name the placeholders; only text and values count.
		if (/^\s*(\/?\*|\/\/)/.test(line)) return;
		for (const [gap] of line.matchAll(GAP)) gaps.push(`${join(DIR, file)}:${i + 1}  ${gap}`);
	});
}

if (gaps.length) {
	console.error('\n  Build stopped: an app privacy policy is not finished\n');
	for (const gap of gaps) console.error(`    - ${gap}`);
	console.error('\n  Fix: replace each placeholder with the approved text or date.\n');
	process.exit(1);
}

console.log(`  policy check: ${files.length} file(s) in ${DIR}, no placeholders`);
