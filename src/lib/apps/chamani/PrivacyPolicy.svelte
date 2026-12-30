<script>
	/**
	 * One language version of Chamani's privacy policy. The page passes its
	 * language and the text; everything else comes from privacy.js.
	 */
	import { site } from '$lib/site.js';
	import { formatUpdated, updated, versions } from './privacy.js';

	let { lang, Text } = $props();

	const version = $derived(versions.find((v) => v.lang === lang));
	const date = $derived(formatUpdated(lang));
</script>

<svelte:head>
	<title>{version.title} — {site.name}</title>
	<meta name="description" content={version.description} />
	{#if versions.length > 1}
		{#each versions as v (v.lang)}
			<link rel="alternate" hreflang={v.lang} href={site.url + v.href} />
		{/each}
		<link rel="alternate" hreflang="x-default" href={site.url + versions[0].href} />
	{/if}
</svelte:head>

<!-- The site marks every page as English, so the policy names its own language:
     a screen reader then reads a translation with the right voice. -->
<article class="prose" {lang}>
	<p class="meta" lang="en"><span aria-hidden="true">#</span> apps · chamani</p>
	<h1>{version.title}</h1>
	<p>
		<em
			>{version.updatedLabel}
			{#if date === updated}<mark>{date}</mark>{:else}<time datetime={updated}>{date}</time>{/if}</em
		>
	</p>

	{#if versions.length > 1}
		<nav aria-label={version.languagesLabel}>
			<ul class="languages">
				{#each versions as v (v.lang)}
					<li>
						<a href={v.href} lang={v.lang} hreflang={v.lang} aria-current={v.lang === lang ? 'page' : undefined}
							>{v.name}</a
						>
					</li>
				{/each}
			</ul>
		</nav>
	{/if}

	{#if version.note}
		<p>{version.note} <a href={versions[0].href} hreflang="en">{version.original}</a></p>
	{/if}

	<Text />
</article>

<style>
	/* An email or web address must not push a narrow page sideways. */
	article {
		overflow-wrap: break-word;
	}

	.languages {
		display: flex;
		flex-wrap: wrap;
		gap: 0 var(--space-4);
		padding: 0;
		list-style: none;
	}
	.languages li {
		margin: 0;
	}
	.languages a {
		display: inline-flex;
		align-items: center;
		min-height: 40px;
	}
	.languages a[aria-current] {
		font-weight: 600;
		text-decoration: none;
	}
</style>
