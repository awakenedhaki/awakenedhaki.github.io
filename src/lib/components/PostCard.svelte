<script>
	/**
	 * PostCard — one entry in a post listing.
	 * The metadata line is set like a code comment (`# date · categories`),
	 * and the categories and tags link to their own listing pages.
	 */
	import { formatDate, categorySlug, projectBySeries } from '$lib/posts.js';

	let { post } = $props();
</script>

<article>
	<p class="meta">
		<span aria-hidden="true">#</span> {formatDate(post.date)} ·
		{#each post.categories ?? [] as name, i}{i ? ', ' : ''}<a class="theme" href={`/categories/${categorySlug(name)}/`}>{name}</a>{/each}
		{#if post.series}
			· <a class="series" href={`/projects/${post.series}/`}>{projectBySeries(post.series)?.title}, pt. {post.part}</a>
		{/if}
	</p>
	<h3><a href={`/blog/${post.slug}/`}>{post.title}</a></h3>
	{#if post.description}
		<p class="desc">{post.description}</p>
	{/if}
	{#if post.tags?.length}
		<p class="meta tags">
			{#each post.tags as tag}
				<a href={`/tags/${tag}/`}><span aria-hidden="true">#</span>{tag}</a>
			{/each}
		</p>
	{/if}
</article>

<style>
	/* Compact rows: the date line, title and tags sit close together, and
	   the gap between rows comes from the padding alone. */
	article {
		padding-block: 0.85rem;
		border-bottom: 1px solid var(--divider);
	}

	p {
		margin: 0;
	}

	h3 {
		margin: 0.15rem 0 0.2rem;
		font-size: var(--type-title-l);
		line-height: 1.3;
	}
	h3 a {
		color: var(--ink);
		text-decoration: none;
	}
	h3 a:hover {
		text-decoration-line: underline;
	}

	.theme {
		color: var(--muted);
		text-decoration: none;
	}
	.theme:hover {
		text-decoration-line: underline;
	}

	.series {
		color: var(--muted);
		text-decoration: none;
	}
	.series:hover {
		text-decoration-line: underline;
	}

	.desc {
		color: var(--muted);
		max-width: var(--measure);
	}

	.tags {
		margin-top: 0.2rem;
		display: flex;
		gap: 0.7rem;
		flex-wrap: wrap;
	}
	.tags a {
		color: var(--muted);
		text-decoration: none;
	}
	.tags a:hover {
		color: var(--ink);
		text-decoration-line: underline;
	}
</style>
