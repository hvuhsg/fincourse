<script lang="ts">
	let cashflows = $state<number[]>([-200_000, 60_000, 60_000, 60_000, 60_000, 60_000]);
	let rate = $state(10);

	function fmt(x: number, d = 0) {
		if (!isFinite(x)) return '—';
		return x.toLocaleString(undefined, { minimumFractionDigits: d, maximumFractionDigits: d });
	}

	function npvAt(r: number): number {
		const y = r / 100;
		return cashflows.reduce((s, c, t) => s + c / Math.pow(1 + y, t), 0);
	}

	let npv = $derived(npvAt(rate));

	let irr = $derived.by(() => {
		// Bisection on [-0.99, 1.0]
		let lo = -0.99,
			hi = 1.0;
		const f = (r: number) =>
			cashflows.reduce((s, c, t) => s + c / Math.pow(1 + r, t), 0);
		const fLo = f(lo),
			fHi = f(hi);
		if (fLo * fHi > 0) return null;
		for (let i = 0; i < 80; i++) {
			const mid = (lo + hi) / 2;
			const fMid = f(mid);
			if (Math.abs(fMid) < 0.01) return mid;
			if (fMid * fLo < 0) hi = mid;
			else {
				lo = mid;
			}
		}
		return (lo + hi) / 2;
	});

	const W = 380,
		H = 180;
	let pvs = $derived(cashflows.map((c, t) => c / Math.pow(1 + rate / 100, t)));
	let yMax = $derived(Math.max(...pvs.map(Math.abs), 1));
	let bw = $derived((W - 50) / cashflows.length);
	let zeroY = $derived(H / 2);

	function update(i: number, val: string) {
		const v = parseFloat(val.replace(/,/g, ''));
		if (!isNaN(v)) {
			cashflows = cashflows.map((c, j) => (j === i ? v : c));
		}
	}
</script>

<div class="widget">
	<label style="display:block; margin-bottom:6px;">Cash flows by period (period 0 is today)</label>
	<div style="display:grid; grid-template-columns:repeat({cashflows.length}, 1fr); gap:4px; margin-bottom:10px;">
		{#each cashflows as c, i (i)}
			<div style="display:flex; flex-direction:column; gap:2px;">
				<span style="font-size:10px; color:var(--ink-3); text-align:center;">t={i}</span>
				<input
					type="number"
					value={c}
					step="10000"
					oninput={(e) => update(i, (e.target as HTMLInputElement).value)}
					style="width:100%; font-size:12px; padding:4px;"
				/>
			</div>
		{/each}
	</div>
	<label>Discount rate: {rate.toFixed(1)}%</label>
	<input type="range" min="0" max="30" step="0.5" bind:value={rate} />
	<svg
		width={W}
		height={H}
		style="display:block; margin:8px auto; background:var(--paper); border:1px solid var(--line); border-radius:8px;"
	>
		<line x1="38" y1={zeroY} x2={W - 10} y2={zeroY} stroke="var(--ink-3)" />
		<text x="6" y="14" font-size="10" fill="var(--ink-3)">PV</text>
		{#each pvs as v, i (i)}
			{@const h = ((Math.abs(v) / yMax) * (H / 2 - 14)).toFixed(1)}
			{@const x0 = 40 + bw * i}
			{@const isNeg = v < 0}
			<rect
				x={x0.toFixed(1)}
				y={isNeg ? zeroY : (zeroY - +h).toFixed(1)}
				width={(bw - 4).toFixed(1)}
				height={h}
				fill={isNeg ? 'var(--red)' : 'var(--green)'}
				opacity="0.85"
			/>
			<text x={(x0 + (bw - 4) / 2).toFixed(1)} y={H - 4} font-size="9" text-anchor="middle" fill="var(--ink-3)">t{i}</text>
		{/each}
	</svg>
	<div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
		<div class="out" style="border-color: {npv >= 0 ? 'var(--green)' : 'var(--red)'}">
			<small style="color: {npv >= 0 ? 'var(--green)' : 'var(--red)'}">NPV at {rate.toFixed(1)}%</small>
			₪{fmt(npv)}
		</div>
		<div class="out"><small>IRR</small>{irr === null ? '—' : (irr * 100).toFixed(1) + '%'}</div>
	</div>
	<div style="font-size:12px; color:var(--ink-3); margin-top:8px; text-align:center;">
		NPV &gt; 0 ⇒ accept. IRR is the rate where NPV = 0; project beats the cost of capital when IRR &gt; rate.
	</div>
</div>
