<script>
	/** One category's posts as cards, newest first (e.g. /categories/tidytuesday/). */
	import { site } from '$lib/site.js';
	import { posts, inCategory } from '$lib/posts.js';
	import PostTile from '$lib/components/PostTile.svelte';

	let { data } = $props();

	const matching = $derived(posts.filter((post) => inCategory(post, data.category.slug)));
</script>

<svelte:head>
	<title>{data.category.name} — {site.name}</title>
	<meta name="description" content="Posts filed under {data.category.name} on {site.name}." />
</svelte:head>

<p class="kicker">Category</p>
<h1>{data.category.name}</h1>
<p class="intro">
	{matching.length} {matching.length === 1 ? 'post' : 'posts'} ·
	<a href="/categories/">all categories</a>
</p>

<div class="grid">
	{#each matching as post (post.slug)}
		<PostTile {post} />
	{/each}
</div>

<style>
	h1 {
		margin: 0 0 var(--space-2);
		font-size: 2.4rem;
	}
	.intro {
		margin: 0 0 var(--space-8);
		color: var(--muted);
	}
	.intro a {
		color: var(--accent);
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(15rem, 1fr));
		gap: var(--space-6);
	}
</style>
