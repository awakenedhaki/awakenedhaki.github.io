<script>
	/**
	 * Home page.
	 *
	 * The hero pairs the intro copy with the site mark (the hex logo), drawn
	 * large. It is decorative, so it is hidden from assistive tech.
	 */
	import { site, themes } from '$lib/site.js';
	import { posts } from '$lib/posts.js';
	import PostCard from '$lib/components/PostCard.svelte';
	import SocialLinks from '$lib/components/SocialLinks.svelte';
	import HexLogo from '$lib/components/HexLogo.svelte';

	const recent = posts.slice(0, 3);
</script>

<svelte:head>
	<title>{site.name} — {site.tagline}</title>
	<meta name="description" content={site.description} />
</svelte:head>

<section class="hero">
	<div class="copy">
		<p class="meta"><span aria-hidden="true">#</span> a data-science blog for researchers</p>
		<h1>{site.name}</h1>
		<p class="tagline">
			{site.tagline} — tutorials, paper reviews, visualisation and coding
			challenges, in <strong>R</strong> and <strong>Python</strong> side by side.
		</p>
		<div class="socials-row">
			<SocialLinks />
		</div>

		<p class="meta themes-line">
			{#each themes as t, i}{i ? ' · ' : ''}<a href={`/topics/${t.id}/`}>{t.label.toLowerCase()}</a>{/each}
		</p>
	</div>

	<div class="logo">
		<HexLogo size={200} />
	</div>
</section>

<section>
	<h2 class="section-title"><span class="meta"></span><span aria-hidden="true">##</span> Latest posts</h2>
	{#each recent as post}
		<PostCard {post} />
	{/each}
	<p class="all-link"><a href="/blog/">All posts →</a></p>
</section>

<style>
	.socials-row {
		margin: 1.25rem 0 0.25rem;
	}

	.hero {
		display: grid;
		grid-template-columns: 1.2fr 1fr;
		gap: 2.5rem;
		align-items: center;
		padding-block: 2rem 3.5rem;
		border-bottom: 1px solid var(--divider);
	}

	h1 {
		font-size: var(--type-display);
		letter-spacing: var(--tracking-display);
		margin: 0.4rem 0 0.8rem;
	}

	.tagline {
		font-size: var(--type-body-l);
		color: var(--muted);
		max-width: 32rem;
	}

	.themes-line a {
		color: var(--ink);
		text-decoration: none;
	}
	.themes-line a:hover {
		text-decoration-line: underline;
	}

	/* --- the logo ---------------------------------------------------------- */
	.logo {
		justify-self: end;
	}

	.section-title {
		font-size: var(--type-headline);
		margin-top: 2.5rem;
	}

	.all-link {
		margin-top: 1.4rem;
	}

	@media (max-width: 720px) {
		.hero {
			grid-template-columns: 1fr;
		}
		.logo {
			justify-self: start;
		}
	}
</style>
