<script lang="ts">
	let rho = $state(0);
	const sA = 0.15,
		sB = 0.3,
		rA = 0.06,
		rB = 0.12;
	const W = 360,
		H = 220;
	const xMax = 0.35,
		xMin = 0,
		yMax = 0.14,
		yMin = 0.04;

	function px(x: number) {
		return 36 + ((x - xMin) / (xMax - xMin)) * (W - 50);
	}
	function py(y: number) {
		return H - 22 - ((y - yMin) / (yMax - yMin)) * (H - 40);
	}

	let path = $derived.by(() => {
		const pts: [number, number][] = [];
		for (let w = 0; w <= 1.001; w += 0.02) {
			const wb = 1 - w;
			const ret = w * rA + wb * rB;
			const sigSq = w * w * sA * sA + wb * wb * sB * sB + 2 * w * wb * rho * sA * sB;
			pts.push([Math.sqrt(sigSq), ret]);
		}
		return pts.map((p, i) => (i === 0 ? 'M' : 'L') + px(p[0]).toFixed(1) + ' ' + py(p[1]).toFixed(1)).join(' ');
	});
</script>

<div class="widget">
	<label>Correlation ρ between A and B: {rho.toFixed(2)}</label>
	<input type="range" min="-1" max="1" step="0.1" bind:value={rho} />
	<svg
		width={W}
		height={H}
		style="display:block; margin:10px auto 4px; background:var(--paper); border:1px solid var(--line); border-radius:8px;"
	>
		<line x1="36" y1={H - 22} x2={W - 10} y2={H - 22} stroke="var(--ink-3)" />
		<line x1="36" y1="10" x2="36" y2={H - 22} stroke="var(--ink-3)" />
		<text x={W - 10} y={H - 6} font-size="10" text-anchor="end" fill="var(--ink-3)">σ (risk)</text>
		<text x="6" y="14" font-size="10" fill="var(--ink-3)">E[R]</text>
		<path d={path} stroke="var(--accent)" stroke-width="2.5" fill="none" />
		<circle cx={px(sA)} cy={py(rA)} r="4" fill="var(--blue)" />
		<text x={px(sA) + 8} y={py(rA) + 4} font-size="11" fill="var(--blue)">A</text>
		<circle cx={px(sB)} cy={py(rB)} r="4" fill="var(--green)" />
		<text x={px(sB) + 8} y={py(rB) + 4} font-size="11" fill="var(--green)">B</text>
	</svg>
	<div style="font-size:12px; color:var(--ink-3); margin-top:6px; text-align:center;">
		Drag ρ. Lower correlation ⇒ frontier curves further left (lower risk for same return).
	</div>
</div>
