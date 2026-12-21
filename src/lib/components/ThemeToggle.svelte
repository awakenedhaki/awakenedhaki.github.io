<script>
	/**
	 * ThemeToggle — Light · Dark · System, as three toggles always on show.
	 *
	 * Underneath it is a native radio group: screen readers announce
	 * "Theme, Light, 1 of 3", arrow keys move between the choices, and Tab
	 * enters and leaves the group in one stop. Each radio is drawn as an icon
	 * segment (sun, moon, screen), with the choice filled in the accent.
	 *
	 * The radio itself covers its segment, invisible but focusable, so the
	 * focus ring drawn on it is the one the reader sees.
	 */
	import { setTheme, theme } from '$lib/theme.svelte.js';

	const OPTIONS = [
		{ id: 'light', label: 'Light' },
		{ id: 'dark', label: 'Dark' },
		{ id: 'system', label: 'System' }
	];
</script>

<fieldset class="toggle">
	<legend>Theme</legend>
	{#each OPTIONS as option}
		<label title={option.label}>
			<input
				type="radio"
				name="theme"
				value={option.id}
				checked={theme.choice === option.id}
				onchange={() => setTheme(option.id)}
			/>
			<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
				{#if option.id === 'light'}
					<circle cx="12" cy="12" r="4" />
					<path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4" />
				{:else if option.id === 'dark'}
					<path d="M19.5 14.5A7.8 7.8 0 0 1 9.5 4.5a8 8 0 1 0 10 10Z" />
				{:else}
					<rect x="3" y="4.5" width="18" height="12" rx="1.5" />
					<path d="M9 20h6M12 16.5V20" />
				{/if}
			</svg>
			<span class="name">{option.label}</span>
		</label>
	{/each}
</fieldset>

<style>
	.toggle {
		display: inline-flex;
		margin: 0;
		padding: 0;
		border: 1px solid var(--divider);
		border-radius: var(--radius-card);
		background: var(--page);
	}

	/* Named for assistive tech; the icons say it on screen. */
	legend,
	.name {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}

	label {
		position: relative;
		display: grid;
		place-items: center;
		width: 40px;
		height: 40px;
		color: var(--muted);
		cursor: pointer;
	}
	label + label {
		border-left: 1px solid var(--divider);
	}
	label:hover {
		color: var(--ink);
	}
	label:has(input:checked) {
		color: var(--accent);
		background: var(--tile);
	}

	input {
		position: absolute;
		inset: 0;
		margin: 0;
		appearance: none;
		background: none;
		border-radius: var(--radius-tile);
		cursor: pointer;
	}
	input:focus-visible {
		outline: 2px solid var(--accent);
		outline-offset: -2px;
	}

	svg {
		width: 18px;
		height: 18px;
		pointer-events: none;
	}
	label:has(input:checked) svg {
		stroke-width: 2.1;
	}
</style>
