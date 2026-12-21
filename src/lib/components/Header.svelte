<script>
	/**
	 * Site header, after the reference layout: the RV mark and the name in the
	 * serif, the section links right after it as plain text, and the tools
	 * (search, and the light · dark · system toggle) pushed to the far end. The current section is in the
	 * accent with a 2px rule under it.
	 */
	import { site } from '$lib/site.js';
	import ThemeToggle from './ThemeToggle.svelte';
	import SearchBar from './SearchBar.svelte';
	import HexLogo from './HexLogo.svelte';
	import { page } from '$app/state';

	// The section the reader is in: the item's own page or anything under it.
	// Every href ends in a slash (trailingSlash: 'always'), so one prefix
	// test covers both.
	const isCurrent = (href) => page.url.pathname.startsWith(href);
</script>

<header>
	<div class="wrap bar">
		<a class="wordmark" href="/">
			<HexLogo size={26} />
			<span>{site.name}</span>
		</a>
		<nav aria-label="Main">
			{#each site.nav as item}
				<a href={item.href} aria-current={isCurrent(item.href) ? 'page' : undefined}>{item.label}</a>
			{/each}
		</nav>
		<div class="tools">
			<SearchBar />
			<ThemeToggle />
		</div>
	</div>
</header>

<style>
	header {
		position: sticky;
		top: 0;
		z-index: 10;
		/* Flat: a strip a shade lighter than the page with a hairline below,
		   always opaque, so the search scrim never shows through. */
		border-bottom: 1px solid var(--divider);
		background: var(--tile);
	}

	.bar {
		display: flex;
		align-items: center;
		gap: var(--space-6);
		padding-block: 0.75rem;
	}

	.wordmark {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		font-family: var(--font-display);
		font-weight: 500;
		font-size: 1.35rem;
		line-height: 1;
		letter-spacing: -0.015em;
		color: var(--ink);
		text-decoration: none;
		white-space: nowrap;
	}
	/* Newsreader's tall ascent puts its letters high in a line-height: 1
	   box, so centring the boxes leaves the name above the mark. Drop it so
	   the mark centres between the capitals and the lowercase (measured:
	   within 0.5px at this size). */
	.wordmark span {
		position: relative;
		top: 0.08em;
	}
	.wordmark:hover {
		color: var(--accent);
	}

	nav {
		display: flex;
		align-items: center;
		gap: 0.25rem;
	}
	/* Ink text, accent on hover, and for the current section the accent
	   with a 2px rule along the bottom of the item. */
	nav > a {
		display: inline-flex;
		align-items: center;
		min-height: 40px;
		padding: 0 0.6rem;
		border-bottom: 2px solid transparent;
		border-top: 2px solid transparent;
		font-size: var(--type-body-l);
		color: var(--ink);
		text-decoration: none;
	}
	nav > a:hover {
		color: var(--accent);
	}
	nav > a[aria-current='page'] {
		color: var(--accent);
		border-bottom-color: var(--accent);
	}

	.tools {
		display: flex;
		align-items: center;
		gap: var(--space-2);
		margin-left: auto;
	}

	/* Narrow screens: the bar wraps. The name and tools stay on the first
	   row, the section links take the second. */
	@media (max-width: 760px) {
		.bar {
			flex-wrap: wrap;
			column-gap: var(--space-3);
			row-gap: 0.25rem;
			padding-block: 0.5rem;
		}
		nav {
			order: 3;
			width: 100%;
			margin-left: -0.6rem;
		}
		.tools {
			gap: var(--space-1);
		}
	}
	/* Small phones: a smaller name, so the name and the tools (search and
	   the three theme toggles) still share the first row. */
	@media (max-width: 400px) {
		.wordmark {
			gap: 0.45rem;
			font-size: 1.1rem;
		}
		.wordmark :global(svg) {
			width: auto;
			height: 22px;
		}
	}
</style>
