<script>
	/** Site footer: the credit on the left, the social links on the right. */
	import SocialLinks from './SocialLinks.svelte';
	import { site } from '$lib/site.js';
	const year = new Date().getFullYear();
</script>

<footer>
	<div class="wrap row">
		<p>© {year} {site.author}. Built with SvelteKit and mdsvex.</p>
		<SocialLinks />
	</div>
</footer>

<style>
	footer {
		border-top: 1px solid var(--divider);
		margin-top: 4rem;
		padding-block: var(--space-5);
	}

	.row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-4);
		flex-wrap: wrap;
	}

	p {
		margin: 0;
		font-size: var(--type-body);
		color: var(--muted);
	}
</style>
