<script>
	/**
	 * Every post as a grid of cards, with a categories column (all, by year,
	 * and every category the posts use, each with its count), an order menu
	 * and a text filter.
	 *
	 * The page is prerendered with every card in it, so without JavaScript it
	 * is the full archive, newest first. Filtering happens in the page; the
	 * shareable views are /categories/<slug>/ and /tags/<tag>/.
	 */
	import { site } from '$lib/site.js';
	import { posts, postYear, categoryCounts, inCategory as filedUnder } from '$lib/posts.js';
	import PostTile from '$lib/components/PostTile.svelte';

	const years = [...new Set(posts.map(postYear))].map((year) => ({
		id: `year:${year}`,
		label: String(year),
		count: posts.filter((p) => postYear(p) === year).length
	}));
	const categories = categoryCounts().map((c) => ({
		id: `category:${c.slug}`,
		label: c.name,
		count: c.count
	}));

	const orders = {
		newest: { label: 'Newest first', sort: (a, b) => b.date.localeCompare(a.date) },
		oldest: { label: 'Oldest first', sort: (a, b) => a.date.localeCompare(b.date) },
		title: { label: 'Title', sort: (a, b) => a.title.localeCompare(b.title) }
	};

	let category = $state('all');
	let order = $state('newest');
	let query = $state('');

	function inSelection(post) {
		if (category === 'all') return true;
		const [kind, value] = category.split(':');
		return kind === 'year' ? String(postYear(post)) === value : filedUnder(post, value);
	}

	function matches(post) {
		const q = query.trim().toLowerCase();
		if (!q) return true;
		return [post.title, post.description, ...(post.categories ?? []), ...(post.tags ?? [])]
			.filter(Boolean)
			.some((text) => text.toLowerCase().includes(q));
	}

	const shown = $derived(posts.filter((p) => inSelection(p) && matches(p)).sort(orders[order].sort));
</script>

<svelte:head>
	<title>Posts — {site.name}</title>
	<meta name="description" content={site.description} />
</svelte:head>

<div class="layout">
	<div class="main">
		<h1>Posts</h1>
		<p class="intro">
			Everything I've written: projects, visualizations, re-analyses, challenges and tutorials. Also
			by <a href="/projects/">project</a>, <a href="/categories/">category</a> and
			<a href="/tags/">tag</a>.
		</p>

		<div class="toolbar">
			<label class="field order">
				<span class="visually-hidden">Order by</span>
				<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2v12M1.5 11.5 4 14l2.5-2.5M9 4h6M9 8h4.5M9 12h3" /></svg>
				<select bind:value={order}>
					{#each Object.entries(orders) as [id, o]}
						<option value={id}>{o.label}</option>
					{/each}
				</select>
			</label>
			<label class="field filter">
				<span class="visually-hidden">Filter posts</span>
				<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.5" /><path d="m10.5 10.5 4 4" /></svg>
				<input type="search" placeholder="Filter" bind:value={query} />
			</label>
		</div>

		<p class="count" aria-live="polite">
			{shown.length} of {posts.length} {posts.length === 1 ? 'post' : 'posts'}
		</p>

		{#if shown.length}
			<div class="grid">
				{#each shown as post (post.slug)}
					<PostTile {post} />
				{/each}
			</div>
		{:else}
			<p class="empty">No posts match. <button type="button" onclick={() => ((category = 'all'), (query = ''))}>Show all posts</button></p>
		{/if}
	</div>

	<nav class="categories" aria-labelledby="categories-title">
		<h2 id="categories-title" class="kicker">Browse</h2>
		<ul>
			<li>
				<button type="button" aria-pressed={category === 'all'} onclick={() => (category = 'all')}>
					All <span class="n">({posts.length})</span>
				</button>
			</li>
		</ul>
		{#each [['Categories', categories], ['Years', years]] as [heading, items]}
			<h3>{heading}</h3>
			<ul>
				{#each items as c}
					<li>
						<button type="button" aria-pressed={category === c.id} onclick={() => (category = c.id)}>
							{c.label} <span class="n">({c.count})</span>
						</button>
					</li>
				{/each}
			</ul>
		{/each}
	</nav>
</div>

<style>
	.layout {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 14rem;
		gap: var(--space-12);
		align-items: start;
	}

	h1 {
		margin: 0 0 var(--space-2);
		font-size: 2.4rem;
	}
	.intro {
		margin: 0 0 var(--space-6);
		font-size: 1.1rem;
		color: var(--muted);
	}
	.intro a {
		color: var(--accent);
	}

	/* ---- toolbar ---------------------------------------------------------- */
	.toolbar {
		display: flex;
		justify-content: space-between;
		gap: var(--space-4);
		flex-wrap: wrap;
	}
	.field {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		min-height: 40px;
		padding-inline: var(--space-3);
		border: 1px solid var(--outline);
		border-radius: var(--radius-card);
		background: var(--tile);
	}
	.field:focus-within {
		outline: 2px solid var(--accent);
		outline-offset: 1px;
	}
	.field svg {
		width: 16px;
		height: 16px;
		flex: none;
		fill: none;
		stroke: var(--muted);
		stroke-width: 1.4;
		stroke-linecap: round;
	}
	select,
	input {
		min-height: 38px;
		border: none;
		background: transparent;
		color: var(--ink);
		font: inherit;
	}
	select:focus,
	input:focus {
		outline: none;
	}
	select {
		padding-right: var(--space-2);
		cursor: pointer;
	}
	.filter input {
		width: 12rem;
	}
	input::placeholder {
		color: var(--muted);
	}

	.count {
		margin: var(--space-4) 0;
		font-family: var(--font-mono);
		font-size: var(--type-meta);
		color: var(--muted);
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(14.5rem, 1fr));
		gap: var(--space-6);
	}

	.empty button {
		padding: 0;
		border: none;
		background: none;
		color: var(--accent);
		font: inherit;
		text-decoration: underline;
		cursor: pointer;
	}

	/* ---- categories ------------------------------------------------------- */
	/* Sticky beside the cards; a long list of categories scrolls within. */
	.categories {
		position: sticky;
		top: 6rem;
		max-height: calc(100vh - 7rem);
		overflow-y: auto;
	}
	.categories .kicker {
		margin-bottom: var(--space-3);
	}
	h3 {
		margin: var(--space-5) 0 var(--space-1);
		font-family: var(--font-body);
		font-size: var(--type-label);
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--muted);
	}
	ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.categories button {
		display: block;
		width: 100%;
		min-height: 32px;
		padding: var(--space-1) 0;
		border: none;
		background: none;
		color: var(--ink);
		font: inherit;
		font-size: 1.05rem;
		text-align: left;
		cursor: pointer;
	}
	.categories button:hover {
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}
	.categories button[aria-pressed='true'] {
		color: var(--accent);
		font-weight: 600;
	}
	.n {
		font-family: var(--font-mono);
		font-size: var(--type-meta);
		color: var(--muted);
	}

	.visually-hidden {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}

	/* Narrow screens: categories move above the cards and run inline. */
	@media (max-width: 900px) {
		.layout {
			grid-template-columns: 1fr;
			gap: var(--space-6);
		}
		.categories {
			position: static;
			order: -1;
			max-height: none;
		}
		.categories ul {
			display: flex;
			flex-wrap: wrap;
			gap: 0 var(--space-4);
		}
		.categories button {
			width: auto;
		}
		.categories h3 {
			margin-top: var(--space-2);
		}
	}
</style>
