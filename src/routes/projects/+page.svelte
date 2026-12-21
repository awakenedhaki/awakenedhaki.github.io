<script>
	/**
	 * Projects: things built or worked through over several posts (every
	 * series), and single posts filed under the project category. Most
	 * recently updated first.
	 */
	import { site } from '$lib/site.js';
	import { allProjects } from '$lib/posts.js';
	import ProjectTile from '$lib/components/ProjectTile.svelte';

	const projects = allProjects();
</script>

<svelte:head>
	<title>Projects — {site.name}</title>
	<meta name="description" content="Personal projects on {site.name}: games, simulations and analyses, written up part by part." />
</svelte:head>

<p class="kicker">Projects</p>
<h1>Things I built, and how</h1>
<p class="intro">
	Personal projects, from games to re-analyses of public data, written up part by part with the
	code alongside.
</p>

{#if projects.length}
	<div class="grid">
		{#each projects as project (project.id)}
			<ProjectTile {project} />
		{/each}
	</div>
{:else}
	<p class="empty">
		No projects yet. Give a post <code>series: &lt;id&gt;</code>, or the category
		<code>{site.projectCategory}</code>.
	</p>
{/if}

<style>
	h1 {
		margin: 0 0 var(--space-2);
		font-size: 2.4rem;
	}
	.intro {
		max-width: 40rem;
		margin: 0 0 var(--space-8);
		font-size: 1.1rem;
		color: var(--muted);
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(18rem, 1fr));
		gap: var(--space-6);
	}
	.empty {
		color: var(--muted);
	}
</style>
