<script lang="ts">
	let z = $state(1);
	const W = 360,
		H = 180,
		mid = W / 2;

	function pdf(x: number) {
		return Math.exp((-x * x) / 2) / Math.sqrt(2 * Math.PI);
	}

	let pts = $derived.by(() => {
		const N = 80;
		const out: [number, number][] = [];
		for (let i = 0; i <= N; i++) {
			const x = -3 + (6 * i) / N;
			const y = pdf(x);
			out.push([mid + x * 50, H - 20 - y * 280]);
		}
		return out;
	});
	let pathD = $derived(
		pts.map((p, i) => (i === 0 ? 'M' : 'L') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ')
	);
	let shadeD = $derived.by(() => {
		const shadedPts = pts.filter((p) => p[0] >= mid - z * 50 && p[0] <= mid + z * 50);
		if (!shadedPts.length) return '';
		return (
			`M${mid - z * 50} ${H - 20} ` +
			shadedPts.map((p) => 'L' + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ') +
			` L${mid + z * 50} ${H - 20} Z`
		);
	});
	let shaded = $derived.by(() => {
		const samples = 200;
		let s = 0;
		for (let i = -samples; i < samples; i++) {
			const x = (i / samples) * 4;
			if (Math.abs(x) <= z) s += pdf(x) * (4 / samples);
		}
		return s;
	});
</script>

<div class="widget">
	<label>Z range: ±{z.toFixed(2)}σ</label>
	<input type="range" min="0" max="3" step="0.1" bind:value={z} />
	<svg width={W} height={H} style="margin:8px auto; display:block;">
		<path d={shadeD} fill="var(--accent-soft)" />
		<path d={pathD} stroke="var(--accent)" stroke-width="2" fill="none" />
		<line x1="0" y1={H - 20} x2={W} y2={H - 20} stroke="var(--line-strong)" />
		<line x1={mid} y1="0" x2={mid} y2={H - 20} stroke="var(--line)" stroke-dasharray="3 3" />
		<text x={mid} y={H - 4} font-size="10" text-anchor="middle" fill="var(--ink-3)">μ</text>
		<text x={mid + 50} y={H - 4} font-size="10" text-anchor="middle" fill="var(--ink-3)">+1σ</text>
		<text x={mid - 50} y={H - 4} font-size="10" text-anchor="middle" fill="var(--ink-3)">-1σ</text>
		<text x={mid + 100} y={H - 4} font-size="10" text-anchor="middle" fill="var(--ink-3)">+2σ</text>
		<text x={mid - 100} y={H - 4} font-size="10" text-anchor="middle" fill="var(--ink-3)">-2σ</text>
	</svg>
	<div class="out">
		<small>P(within ±{z.toFixed(2)}σ)</small>{(shaded * 100).toFixed(1)}%
	</div>
</div>
