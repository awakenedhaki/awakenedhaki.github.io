<script>
	/**
	 * Home page: a hero (kicker, headline, intro, two actions, and the
	 * residuals figure), the latest posts, projects and charts as cards, a
	 * row of counts, and a short about. A section with nothing in it is left
	 * out.
	 */
	import { site } from '$lib/site.js';
	import { posts, postYear, allProjects, galleryPosts, categoryCounts } from '$lib/posts.js';
	import PostTile from '$lib/components/PostTile.svelte';
	import ProjectTile from '$lib/components/ProjectTile.svelte';
	import Cover from '$lib/components/Cover.svelte';
	import Residuals from '$lib/components/Residuals.svelte';

	const recent = posts.slice(0, 3);
	const projects = allProjects();
	const charts = galleryPosts();
	const categories = categoryCounts();

	const since = posts.length ? Math.min(...posts.map(postYear)) : new Date().getFullYear();
	const stats = [
		{ value: posts.length, label: posts.length === 1 ? 'post' : 'posts' },
		{ value: projects.length, label: projects.length === 1 ? 'project' : 'projects' },
		{ value: categories.length, label: categories.length === 1 ? 'category' : 'categories' },
		{ value: since, label: 'writing since' }
	];
</script>

<svelte:head>
	<title>{site.name} — {site.tagline}</title>
	<meta name="description" content={site.description} />
</svelte:head>

<section class="hero">
	<div class="copy">
		<p class="kicker">A data-science blog for researchers</p>
		<h1>What <em>remains</em> after the model fits.</h1>
		<p class="intro">
			Personal projects, data visualizations, re-analyses of public data and regular challenges
			like TidyTuesday, in R and Python.
		</p>
		<p class="actions">
			<a class="button primary" href="/blog/">Read the posts</a>
			<a class="button" href="/about/">About</a>
		</p>
	</div>

	<figure class="figure">
		<div class="plot"><Residuals seed="home" points={46} marked={3} label="residual" /></div>
		<figcaption>Figure 1. A fitted line, and what it leaves behind.</figcaption>
	</figure>
</section>

<section>
	<div class="section-head">
		<h2 class="kicker">Recent posts</h2>
		<a href="/blog/">See all →</a>
	</div>
	<div class="grid three">
		{#each recent as post}
			<PostTile {post} />
		{/each}
	</div>
</section>

{#if projects.length}
	<section>
		<div class="section-head">
			<h2 class="kicker">Projects</h2>
			<a href="/projects/">All projects →</a>
		</div>
		<div class="grid three">
			{#each projects.slice(0, 3) as project (project.id)}
				<ProjectTile {project} />
			{/each}
		</div>
	</section>
{/if}

{#if charts.length}
	<section>
		<div class="section-head">
			<h2 class="kicker">Visualizations</h2>
			<a href="/visualizations/">All charts →</a>
		</div>
		<div class="grid charts">
			{#each charts.slice(0, 4) as post (post.slug)}
				<a class="chart" href={`/blog/${post.slug}/`}>
					<Cover {post} ratio="4 / 3" />
					<span class="name">{post.title}</span>
				</a>
			{/each}
		</div>
	</section>
{/if}

<dl class="stats">
	{#each stats as s}
		<div>
			<dt>{s.label}</dt>
			<dd>{s.value}</dd>
		</div>
	{/each}
</dl>

<section class="about">
	<h2 class="kicker">About</h2>
	<p>{site.description}</p>
	<p>Written by {site.author}. <a href="/about/">More about me and this blog</a>.</p>
</section>

<style>
	section + section,
	.stats + section {
		margin-top: var(--space-14);
	}

	/* ---- hero ------------------------------------------------------------- */
	.hero {
		display: grid;
		grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
		gap: var(--space-12);
		align-items: center;
		margin-bottom: var(--space-14);
	}

	h1 {
		margin: 0 0 var(--space-5);
		font-size: clamp(2.1rem, 4.4vw, 3.5rem);
		line-height: 1.1;
		letter-spacing: -0.015em;
		overflow-wrap: break-word;
	}
	h1 em {
		color: var(--accent);
	}

	.intro {
		max-width: 34rem;
		margin: 0 0 var(--space-7);
		font-size: 1.15rem;
		color: var(--muted);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-3);
		margin: 0;
	}

	.figure {
		margin: 0;
		padding: var(--space-5) var(--space-5) var(--space-4);
		border: 1px solid var(--divider);
		border-radius: var(--radius-card);
		background: var(--tile);
	}
	.plot {
		aspect-ratio: 16 / 10;
	}
	figcaption {
		margin-top: var(--space-3);
		font-family: var(--font-mono);
		font-size: var(--type-meta);
		color: var(--muted);
	}

	/* ---- section heads and grids ----------------------------------------- */
	.section-head {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: var(--space-4);
		margin-bottom: var(--space-4);
	}
	.section-head .kicker {
		margin: 0;
	}
	.section-head a {
		font-size: var(--type-body);
		color: var(--accent);
		text-decoration: none;
	}
	.section-head a:hover {
		text-decoration-line: underline;
	}

	.grid {
		display: grid;
		gap: var(--space-6);
	}
	.grid.three {
		grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
	}
	.grid.charts {
		grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr));
	}

	.chart {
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
	.chart:hover {
		border-color: var(--outline);
	}
	.chart:focus-visible {
		outline: 2px solid var(--accent);
		outline-offset: 2px;
	}
	.chart .name {
		padding: var(--space-3) var(--space-4);
		font-family: var(--font-display);
		font-size: var(--type-title);
		font-weight: 500;
		line-height: 1.3;
	}
	.chart:hover .name {
		text-decoration: underline;
		text-decoration-thickness: 1px;
	}

	/* ---- stats ------------------------------------------------------------ */
	.stats {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr));
		gap: var(--space-6) var(--space-8);
		margin: var(--space-14) 0 0;
		padding-block: var(--space-6);
		border-block: 1px solid var(--divider);
	}
	.stats div {
		display: flex;
		flex-direction: column-reverse;
		gap: var(--space-2);
	}
	.stats dd {
		margin: 0;
		font-family: var(--font-display);
		font-size: 2.4rem;
		font-weight: 500;
		line-height: 1;
		letter-spacing: -0.015em;
		font-variant-numeric: lining-nums tabular-nums;
	}
	.stats dt {
		font-size: var(--type-body);
		color: var(--muted);
	}

	/* ---- about ------------------------------------------------------------ */
	.about {
		max-width: 70ch;
	}
	.about p {
		margin: 0 0 var(--space-4);
	}
	.about a {
		color: var(--accent);
	}

	@media (max-width: 767px) {
		.hero {
			grid-template-columns: 1fr;
			gap: var(--space-8);
		}
	}
</style>
