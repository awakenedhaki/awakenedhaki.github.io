<script>
	/**
	 * Visualizations: a figure-first gallery of the posts filed under any of
	 * the gallery categories in site.js (data visualization, TidyTuesday…).
	 * Each card is the post's first figure, its title and date.
	 */
	import { site } from '$lib/site.js';
	import { galleryPosts, formatDate, machineDate, categorySlug } from '$lib/posts.js';
	import Cover from '$lib/components/Cover.svelte';

	const shown = galleryPosts();
</script>

<svelte:head>
	<title>Visualizations — {site.name}</title>
	<meta name="description" content="Charts from {site.name}, each with the post and code behind it." />
</svelte:head>

<p class="kicker">Visualizations</p>
<h1>Charts, and the code behind each one</h1>
<p class="intro">
	Figures from the blog, including the TidyTuesday challenges. Open one for the write-up, the data
	and the R or Python that drew it.
</p>

{#if shown.length}
	<div class="gallery">
		{#each shown as post (post.slug)}
			<a class="item" href={`/blog/${post.slug}/`}>
				<Cover {post} ratio="4 / 3" />
				<span class="caption">
					<span class="title">{post.title}</span>
					<time datetime={machineDate(post.date)}>{formatDate(post.date)}</time>
				</span>
			</a>
		{/each}
	</div>
{:else}
	<p class="empty">
		No charts yet. A post appears here when its categories include
		{#each site.gallery as name, i}{i ? (i === site.gallery.length - 1 ? ' or ' : ', ') : ''}<a
				href={`/categories/${categorySlug(name)}/`}>{name}</a
			>{/each}.
	</p>
{/if}

<style>
	h1 {
		margin: 0 0 var(--space-2);
		font-size: 2.4rem;
	}
	.intro {
		max-width: 40rem;
		margin: 0 0 var(--space-8);
		font-size: 1.1rem;
		color: var(--muted);
	}
	.gallery {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(20rem, 1fr));
		gap: var(--space-6);
	}
	.item {
		display: flex;
		flex-direction: column;
		background: var(--tile);
		border: 1px solid var(--divider);
		border-radius: var(--radius-card);
		overflow: hidden;
		color: var(--ink);
		text-decoration: none;
		transition: border-color 120ms ease;
	}
	.item:hover {
		border-color: var(--outline);
	}
	.item:focus-visible {
		outline: 2px solid var(--accent);
		outline-offset: 2px;
	}
	.caption {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: var(--space-4);
		padding: var(--space-3) var(--space-4);
	}
	.title {
		font-family: var(--font-display);
		font-size: var(--type-title);
		font-weight: 500;
		line-height: 1.3;
	}
	.item:hover .title {
		text-decoration: underline;
		text-decoration-thickness: 1px;
	}
	time {
		flex: none;
		font-size: var(--type-body);
		color: var(--muted);
	}
	.empty {
		color: var(--muted);
	}
	.empty a {
		color: var(--accent);
	}
</style>
