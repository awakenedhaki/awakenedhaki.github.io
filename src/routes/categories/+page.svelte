<script>
	/**
	 * Every category, with its post count, most used first. Categories are
	 * free text in each post's frontmatter, so this page is whatever the
	 * posts say; each links to its own page at /categories/<slug>/.
	 */
	import { site } from '$lib/site.js';
	import { categoryCounts } from '$lib/posts.js';

	const categories = categoryCounts();
</script>

<svelte:head>
	<title>Categories — {site.name}</title>
	<meta name="description" content="Every category on {site.name}, with its number of posts." />
</svelte:head>

<p class="kicker">Browse</p>
<h1>Categories</h1>
<p class="intro">
	{categories.length} {categories.length === 1 ? 'category' : 'categories'}. A post can sit in
	several. Also by <a href="/tags/">tag</a> and by <a href="/archive/">year</a>.
</p>

<ul>
	{#each categories as c}
		<li>
			<a href={`/categories/${c.slug}/`}>{c.name} <span class="n">({c.count})</span></a>
		</li>
	{/each}
</ul>

<style>
	h1 {
		margin: 0 0 var(--space-2);
		font-size: 2.4rem;
	}
	.intro {
		margin: 0 0 var(--space-8);
		font-size: 1.1rem;
		color: var(--muted);
	}
	.intro a {
		color: var(--accent);
	}
	ul {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-3);
		margin: 0;
		padding: 0;
		list-style: none;
	}
	li a {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		min-height: 40px;
		padding: 0 var(--space-4);
		border: 1px solid var(--divider);
		border-radius: var(--radius-card);
		background: var(--tile);
		color: var(--ink);
		font-size: var(--type-body-l);
		text-decoration: none;
	}
	li a:hover {
		border-color: var(--accent);
		color: var(--accent);
	}
	.n {
		font-family: var(--font-mono);
		font-size: var(--type-meta);
		color: var(--muted);
	}
</style>
