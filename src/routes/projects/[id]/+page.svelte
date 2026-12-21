<script>
	/**
	 * One project: its description, links to the demo and code, and its parts
	 * as a NUMBERED list — reading order carries information here.
	 */
	import { site } from '$lib/site.js';
	import { projectBySeries, formatDate, machineDate } from '$lib/posts.js';
	import Cover from '$lib/components/Cover.svelte';

	let { data } = $props();

	const project = $derived(projectBySeries(data.id));
</script>

<svelte:head>
	<title>{project.title} — {site.name}</title>
	{#if project.blurb}<meta name="description" content={project.blurb} />{/if}
</svelte:head>

<p class="kicker">Project · {project.parts.length} parts</p>
<h1>{project.title}</h1>
{#if project.blurb}<p class="intro">{project.blurb}</p>{/if}

<p class="actions">
	<a class="button primary" href={`/blog/${project.parts[0].slug}/`}>Start with part 1</a>
	{#if project.demo}<a class="button" href={project.demo} rel="noopener">Try it ↗</a>{/if}
	{#if project.code}<a class="button" href={project.code} rel="noopener">Code ↗</a>{/if}
</p>

<ol>
	{#each project.parts as part, i (part.slug)}
		<li>
			<div class="thumb"><Cover post={part} /></div>
			<div>
				<p class="num">Part {i + 1}</p>
				<h2><a href={`/blog/${part.slug}/`}>{part.title}</a></h2>
				{#if part.description}<p class="desc">{part.description}</p>{/if}
				<p class="date"><time datetime={machineDate(part.date)}>{formatDate(part.date)}</time></p>
			</div>
		</li>
	{/each}
</ol>

<p class="back"><a href="/projects/">← All projects</a></p>

<style>
	h1 {
		margin: 0 0 var(--space-3);
		font-size: 2.4rem;
	}
	.intro {
		max-width: var(--measure);
		margin: 0 0 var(--space-6);
		font-size: 1.1rem;
		color: var(--muted);
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-3);
		margin: 0 0 var(--space-10);
	}

	ol {
		margin: 0;
		padding: 0;
		list-style: none;
		border-top: 1px solid var(--divider);
	}
	li {
		display: grid;
		grid-template-columns: 12rem minmax(0, 1fr);
		gap: var(--space-6);
		align-items: start;
		padding-block: var(--space-6);
		border-bottom: 1px solid var(--divider);
	}
	.thumb {
		border: 1px solid var(--divider);
		border-radius: var(--radius-card);
		overflow: hidden;
	}
	.thumb :global(.cover) {
		border-bottom: none;
	}
	p {
		margin: 0;
	}
	.num {
		font-family: var(--font-mono);
		font-size: var(--type-label);
		text-transform: uppercase;
		letter-spacing: 0.14em;
		color: var(--accent);
	}
	h2 {
		margin: var(--space-1) 0 var(--space-2);
		font-size: var(--type-title-l);
		line-height: 1.25;
	}
	h2 a {
		color: var(--ink);
		text-decoration: none;
	}
	h2 a:hover {
		text-decoration-line: underline;
		text-decoration-thickness: 1px;
	}
	.desc {
		max-width: var(--measure);
		color: var(--muted);
	}
	.date {
		margin-top: var(--space-2);
		font-size: var(--type-body);
		color: var(--muted);
	}
	.back {
		margin-top: var(--space-8);
	}
	.back a {
		color: var(--accent);
		text-decoration: none;
	}
	.back a:hover {
		text-decoration-line: underline;
	}

	@media (max-width: 640px) {
		li {
			grid-template-columns: 1fr;
			gap: var(--space-3);
		}
		.thumb {
			max-width: 20rem;
		}
	}
</style>
