import { error } from '@sveltejs/kit';
import { posts, projectBySeries } from '$lib/posts.js';

/* Finds the multi-part project for this id. */
export function load({ params }) {
	const project = projectBySeries(params.id);
	if (!project) error(404, `No project called "${params.id}"`);
	return { id: params.id };
}

/* One prerendered page per series any post belongs to. */
export function entries() {
	return [...new Set(posts.map((p) => p.series).filter(Boolean))].map((id) => ({ id }));
}
