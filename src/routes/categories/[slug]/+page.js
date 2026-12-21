import { error } from '@sveltejs/kit';
import { categoryCounts } from '$lib/posts.js';

/* Finds the category for this slug and hands it to the page. */
export function load({ params }) {
	const category = categoryCounts().find((c) => c.slug === params.slug);
	if (!category) error(404, `No category called "${params.slug}"`);
	return { category };
}

/* One prerendered page per category any post uses. */
export function entries() {
	return categoryCounts().map((c) => ({ slug: c.slug }));
}
