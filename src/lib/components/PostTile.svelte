<script>
	/**
	 * PostTile: one post as a card in a grid. A cover on top (the post's
	 * first figure, or a residuals motif when it has none), then the title,
	 * its first categories as chips, and the date at the foot.
	 *
	 * The whole card is one link, through the title's stretched ::after; the
	 * chips sit above that layer so they stay links of their own.
	 */
	import { formatDate, machineDate, categorySlug } from '$lib/posts.js';
	import Cover from './Cover.svelte';

	let { post, description = false, chips = 3 } = $props();
</script>

<article class="tile">
	<Cover {post} />

	<div class="body">
		<h3><a href={`/blog/${post.slug}/`}>{post.title}</a></h3>
		<p class="chips">
			{#each (post.categories ?? []).slice(0, chips) as name}
				<a href={`/categories/${categorySlug(name)}/`}>{name}</a>
			{/each}
		</p>
		{#if description && post.description}
			<p class="desc">{post.description}</p>
		{/if}
		<p class="date"><time datetime={machineDate(post.date)}>{formatDate(post.date)}</time></p>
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
		padding: var(--space-4);
	}

	p {
		margin: 0;
	}

	h3 {
		margin: 0;
		font-size: var(--type-title-l);
		line-height: 1.25;
		display: -webkit-box;
		-webkit-line-clamp: 3;
		line-clamp: 3;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}
	h3 a {
		color: var(--ink);
		text-decoration: none;
	}
	/* The whole card is the title's link. */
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

	.chips {
		position: relative; /* above the stretched title link */
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
	}
	.chips > * {
		padding: 0.1rem 0.45rem;
		border: 1px solid var(--divider);
		border-radius: var(--radius-tile);
		font-size: var(--type-body);
		color: var(--accent);
		text-decoration: none;
	}
	.chips a:hover {
		border-color: var(--accent);
	}

	.desc {
		font-size: var(--type-body);
		color: var(--muted);
	}

	.date {
		margin-top: auto;
		padding-top: var(--space-2);
		font-size: var(--type-body);
		color: var(--muted);
	}
</style>
