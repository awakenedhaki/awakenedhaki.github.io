<script>
	/**
	 * Cover: the picture at the top of a card. The post's first figure from
	 * static/thumbs/ (scripts/build-thumbnails.mjs), one copy per mode with
	 * the theme colours already resolved, or the residuals motif seeded by the
	 * post when it has no figure. The hidden copy is display: none, so a lazy
	 * image in it is never fetched. Decorative: the card's title names it.
	 */
	import Residuals from './Residuals.svelte';

	let { post, ratio = '16 / 10' } = $props();

	const ext = $derived(post.figure?.split('.').pop().toLowerCase());
</script>

<div class="cover" style:aspect-ratio={ratio}>
	{#if post.figure}
		<img class="light" src={`/thumbs/${post.slug}-light.${ext}`} alt="" loading="lazy" decoding="async" />
		<img class="dark" src={`/thumbs/${post.slug}-dark.${ext}`} alt="" loading="lazy" decoding="async" />
	{:else}
		<Residuals seed={post.slug} />
	{/if}
</div>

<style>
	.cover {
		padding: var(--space-3);
		border-bottom: 1px solid var(--divider);
		background: var(--page);
	}
	img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: contain;
	}
	.dark {
		display: none;
	}
	:global(html.dark) .light {
		display: none;
	}
	:global(html.dark) .dark {
		display: block;
	}
</style>
