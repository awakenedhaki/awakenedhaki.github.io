<script>
	/**
	 * Residuals: points scattered about a fitted line, the largest misses
	 * marked in the accent. The site's motif (after the tagline, "what remains
	 * after the model fits"): large on the home page, and the cover of any
	 * card whose post has no figure.
	 *
	 * The points are drawn from a seed, so each post gets its own scatter and
	 * the same one on every build. Colours are theme tokens, so it follows
	 * the reader's mode. Decorative: hidden from assistive tech.
	 */
	let { seed = 'residuals', points = 34, marked = 2, label = '' } = $props();

	const W = 320;
	const H = 200;
	const PAD = 18;

	/** A 32-bit hash of the seed string (FNV-1a). */
	function hash(text) {
		let h = 2166136261;
		for (const ch of text) {
			h ^= ch.codePointAt(0);
			h = Math.imul(h, 16777619);
		}
		return h >>> 0;
	}

	/** mulberry32: a small seeded generator, uniform on [0, 1). */
	function generator(state) {
		return () => {
			state = (state + 0x6d2b79f5) >>> 0;
			let t = state;
			t = Math.imul(t ^ (t >>> 15), t | 1);
			t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
			return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
		};
	}

	function draw() {
		const rand = generator(hash(seed));
		const normal = () => Math.sqrt(-2 * Math.log(1 - rand())) * Math.cos(2 * Math.PI * rand());

		const slope = 0.25 + rand() * 0.5;
		const intercept = 0.25 - slope / 4 + rand() * 0.15;
		const line = (x) => intercept + slope * x;

		const pts = Array.from({ length: points }, () => {
			const x = 0.04 + rand() * 0.92;
			const y = Math.min(0.97, Math.max(0.03, line(x) + normal() * 0.07));
			return { x, y, r: Math.abs(y - line(x)) };
		});
		const cutoff = [...pts].sort((a, b) => b.r - a.r)[marked - 1]?.r ?? Infinity;

		const sx = (x) => PAD + x * (W - 2 * PAD);
		const sy = (y) => H - PAD - y * (H - 2 * PAD);
		const dots = pts.map((p) => ({
			cx: sx(p.x),
			cy: sy(p.y),
			fit: sy(line(p.x)),
			hit: p.r >= cutoff && marked > 0
		}));
		const top = dots.filter((d) => d.hit).sort((a, b) => a.cy - b.cy)[0];
		return { dots, x1: sx(0), y1: sy(line(0)), x2: sx(1), y2: sy(line(1)), top };
	}

	const plot = $derived(draw());
</script>

<svg viewBox="0 0 {W} {H}" aria-hidden="true" focusable="false">
	<line class="fit" x1={plot.x1} y1={plot.y1} x2={plot.x2} y2={plot.y2} />
	{#each plot.dots as d}
		{#if d.hit}
			<line class="miss" x1={d.cx} y1={d.fit} x2={d.cx} y2={d.cy} />
		{/if}
	{/each}
	{#each plot.dots as d}
		<circle class:hit={d.hit} cx={d.cx} cy={d.cy} r={d.hit ? 4.5 : 3} />
	{/each}
	{#if label && plot.top}
		<text
			x={plot.top.cx + (plot.top.cx > W / 2 ? -10 : 10)}
			y={Math.max(14, plot.top.cy - 8)}
			text-anchor={plot.top.cx > W / 2 ? 'end' : 'start'}>{label}</text
		>
	{/if}
</svg>

<style>
	svg {
		display: block;
		width: 100%;
		height: 100%;
	}
	.fit {
		stroke: var(--outline);
		stroke-width: 1.25;
	}
	.miss {
		stroke: var(--accent);
		stroke-width: 1.25;
		stroke-dasharray: 3 3;
	}
	circle {
		fill: color-mix(in srgb, var(--outline) 55%, transparent);
	}
	circle.hit {
		fill: var(--accent);
	}
	text {
		fill: var(--accent);
		font-family: var(--font-mono);
		font-size: 12px;
		font-weight: 500;
	}
</style>
