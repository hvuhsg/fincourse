<script lang="ts">
	let pv = $state(10000);
	let r = $state(7);
	let n = $state(30);

	const W = 380,
		H = 220;

	function fmt(x: number, d = 0) {
		return x.toLocaleString(undefined, { minimumFractionDigits: d, maximumFractionDigits: d });
	}

	let series = $derived.by(() => {
		const simple: [number, number][] = [];
		const compound: [number, number][] = [];
		for (let t = 0; t <= n; t++) {
			simple.push([t, pv * (1 + (r / 100) * t)]);
			compound.push([t, pv * Math.pow(1 + r / 100, t)]);
		}
		return { simple, compound };
	});

	let yMax = $derived(Math.max(series.compound[n][1], series.simple[n][1]));

	function px(t: number) {
		return 38 + (t / n) * (W - 50);
	}
	function py(v: number) {
		return H - 24 - (v / yMax) * (H - 40);
	}

	let pathSimple = $derived(
		series.simple.map((p, i) => (i === 0 ? 'M' : 'L') + px(p[0]).toFixed(1) + ' ' + py(p[1]).toFixed(1)).join(' ')
	);
	let pathCompound = $derived(
		series.compound.map((p, i) => (i === 0 ? 'M' : 'L') + px(p[0]).toFixed(1) + ' ' + py(p[1]).toFixed(1)).join(' ')
	);

	let endSimple = $derived(series.simple[n][1]);
	let endCompound = $derived(series.compound[n][1]);
	let gap = $derived(endCompound - endSimple);
</script>

<div class="widget">
	<div class="control-row">
		<div>
			<label>Principal (₪)</label>
			<input type="number" bind:value={pv} min="0" />
		</div>
		<div>
			<label>Rate: {r}%/yr</label>
			<input type="range" min="1" max="15" step="0.5" bind:value={r} />
		</div>
	</div>
	<div class="control-row">
		<div>
			<label>Years: {n}</label>
			<input type="range" min="5" max="50" bind:value={n} />
		</div>
		<div class="out">
			<small>Gap (compound − simple)</small>₪{fmt(gap)}
		</div>
	</div>
	<svg
		width={W}
		height={H}
		style="display:block; margin:auto; background:var(--paper); border:1px solid var(--line); border-radius:8px;"
	>
		<line x1="38" y1={H - 24} x2={W - 12} y2={H - 24} stroke="var(--ink-3)" />
		<line x1="38" y1="10" x2="38" y2={H - 24} stroke="var(--ink-3)" />
		<text x={W - 12} y={H - 8} font-size="10" text-anchor="end" fill="var(--ink-3)">Years</text>
		<text x="6" y="14" font-size="10" fill="var(--ink-3)">FV</text>
		<path d={pathSimple} stroke="var(--blue)" stroke-width="2" fill="none" stroke-dasharray="4 3" />
		<path d={pathCompound} stroke="var(--accent)" stroke-width="2.5" fill="none" />
		<circle cx={px(n)} cy={py(endSimple)} r="3.5" fill="var(--blue)" />
		<circle cx={px(n)} cy={py(endCompound)} r="3.5" fill="var(--accent)" />
	</svg>
	<div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:8px;">
		<div class="out" style="border-color:var(--blue)">
			<small style="color:var(--blue)">Simple — final</small>₪{fmt(endSimple)}
		</div>
		<div class="out" style="border-color:var(--accent)">
			<small style="color:var(--accent)">Compound — final</small>₪{fmt(endCompound)}
		</div>
	</div>
	<div style="font-size:12px; color:var(--ink-3); margin-top:8px; text-align:center;">
		Simple grows in a straight line. Compound bends upward — each year's interest earns interest too.
	</div>
</div>
