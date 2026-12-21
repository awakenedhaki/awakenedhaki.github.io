<script>
	/**
	 * ProjectTile: one project as a card. The cover is its first part's
	 * figure; then the part count, the title, the blurb, and links to the
	 * project (its parts, or the one post), a playable demo and the code.
	 *
	 * The title's stretched link makes the whole card open the project; the
	 * demo and code links sit above that layer.
	 */
	import { formatDate } from '$lib/posts.js';
	import Cover from './Cover.svelte';

	let { project } = $props();

	const single = $derived(project.parts.length === 1);
	const href = $derived(single ? `/blog/${project.cover.slug}/` : `/projects/${project.id}/`);
</script>

<article class="tile">
	<Cover post={project.cover} />
	<div class="body">
		<p class="count">
			{single ? 'One post' : `${project.parts.length} parts`} · {formatDate(project.updated)}
		</p>
		<h3><a {href}>{project.title}</a></h3>
		{#if project.blurb}
			<p class="blurb">{project.blurb}</p>
		{/if}
		{#if project.demo || project.code}
			<p class="links">
				{#if project.demo}<a href={project.demo} rel="noopener">Try it ↗</a>{/if}
				{#if project.code}<a href={project.code} rel="noopener">Code ↗</a>{/if}
			</p>
		{/if}
	</div>
</article>

<style>
	.tile {
		position: relative;
		display: flex;
		flex-direction: column;
		background: var(--tile);
		border: 1px solid var(--divider);
		border-radius: var(--radius-card);
		overflow: hidden;
		transition: border-color 120ms ease;
	}
	.tile:hover {
		border-color: var(--outline);
	}
	.body {
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
		flex: 1;
		padding: var(--space-4) var(--space-5) var(--space-5);
	}
	p {
		margin: 0;
	}
	.count {
		font-family: var(--font-mono);
		font-size: var(--type-label);
		text-transform: uppercase;
		letter-spacing: 0.14em;
		color: var(--accent);
	}
	h3 {
		margin: 0;
		font-size: var(--type-title-l);
		line-height: 1.25;
	}
	h3 a {
		color: var(--ink);
		text-decoration: none;
	}
	h3 a::after {
		content: '';
		position: absolute;
		inset: 0;
	}
	h3 a:focus-visible {
		outline: none;
	}
	.tile:has(h3 a:focus-visible) {
		outline: 2px solid var(--accent);
		outline-offset: 2px;
	}
	.tile:hover h3 a {
		text-decoration-line: underline;
		text-decoration-thickness: 1px;
	}
	.blurb {
		font-size: var(--type-body);
		color: var(--muted);
	}
	.links {
		position: relative; /* above the stretched title link */
		display: flex;
		gap: var(--space-4);
		margin-top: auto;
		padding-top: var(--space-2);
	}
	.links a {
		display: inline-flex;
		align-items: center;
		min-height: 32px;
		color: var(--accent);
		font-size: var(--type-body);
		font-weight: 500;
		text-decoration: none;
	}
	.links a:hover {
		text-decoration-line: underline;
	}
</style>
