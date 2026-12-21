<script>
	/**
	 * HexLogo — the site mark: an R-package hex sticker outline with the
	 * initials RV inside, drawn as a line icon in ink with no fill.
	 *
	 * The letters are strokes, not text, so the mark looks the same whatever
	 * fonts are loaded, and matches static/favicon.svg exactly (pointy-top
	 * regular hexagon, the 2/sqrt(3) ratio of R's canonical 43.9x50.8mm
	 * sticker). The two files are kept separate on purpose: a favicon is
	 * rendered by the browser chrome, where the stylesheet does not reach, so
	 * it must carry its own palette. This one lives inside the page and
	 * follows the theme toggle like everything else.
	 *
	 * @param {number} size - rendered height in px (width follows the ratio)
	 */
	let { size = 26 } = $props();
</script>

<svg
	class="hex"
	viewBox="0 0 100 115.47"
	height={size}
	width={size / 1.1547}
	aria-hidden="true"
	focusable="false"
>
	<!-- inset by half the stroke so the outline is not clipped by the viewBox -->
	<polygon class="outline" points="50,4 96.5,30.85 96.5,84.62 50,111.47 3.5,84.62 3.5,30.85" />
	<!-- R: stem, bowl, leg. V: two strokes meeting at the baseline. -->
	<path class="letters" d="M25 78 V37 H37 A11 11 0 0 1 37 59 H25 M37 59 L48 78 M53 37 L64 78 L75 37" />
</svg>

<style>
	.hex {
		display: block;
		flex: none; /* never let a flex row squash the mark out of ratio */
	}
	/* The studio's icon rule: page background, ink drawing. No filled plate. */
	.outline,
	.letters {
		fill: none;
		stroke: var(--ink);
		stroke-width: 7;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
</style>
