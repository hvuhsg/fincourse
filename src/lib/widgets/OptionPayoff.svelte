<script lang="ts">
	let type = $state<'call' | 'put'>('call');
	let side = $state<'long' | 'short'>('long');
	let strike = $state(100);
	let premium = $state(5);
	const W = 380,
		H = 200;
	const sMin = 50,
		sMax = 150;

	function payoff(s: number) {
		let p = type === 'call' ? Math.max(s - strike, 0) : Math.max(strike - s, 0);
		p -= premium;
		if (side === 'short') p = -p;
		return p;
	}

	let plot = $derived.by(() => {
		const vals: [number, number][] = [];
		for (let s = sMin; s <= sMax; s += 1) vals.push([s, payoff(s)]);
		const minP = Math.min(...vals.map((v) => v[1]), -10);
		const maxP = Math.max(...vals.map((v) => v[1]), 10);
		const px = (s: number) => 30 + ((s - sMin) / (sMax - sMin)) * (W - 50);
		const py = (p: number) => H - 20 - ((p - minP) / (maxP - minP)) * (H - 40);
		const path = vals.map((v, i) => (i === 0 ? 'M' : 'L') + px(v[0]) + ' ' + py(v[1])).join(' ');
		return { path, zeroY: py(0), pxStrike: px(strike), pxBE: px(0) };
	});

	let breakeven = $derived(type === 'call' ? strike + premium : strike - premium);

	function fmt(x: number, d = 0) {
		return x.toLocaleString(undefined, { minimumFractionDigits: d, maximumFractionDigits: d });
	}
</script>

<div class="widget">
	<div class="control-row">
		<div>
			<label>Type</label>
			<div style="display:flex; gap:6px;">
				<button class="btn sm {type === 'call' ? 'primary' : 'ghost'}" onclick={() => (type = 'call')}
					>Call</button
				>
				<button class="btn sm {type === 'put' ? 'primary' : 'ghost'}" onclick={() => (type = 'put')}
					>Put</button
				>
			</div>
		</div>
		<div>
			<label>Side</label>
			<div style="display:flex; gap:6px;">
				<button class="btn sm {side === 'long' ? 'primary' : 'ghost'}" onclick={() => (side = 'long')}
					>Long</button
				>
				<button class="btn sm {side === 'short' ? 'primary' : 'ghost'}" onclick={() => (side = 'short')}
					>Short</button
				>
			</div>
		</div>
	</div>
	<div class="control-row">
		<div>
			<label>Strike (K): ₪{strike}</label>
			<input type="range" min="60" max="140" bind:value={strike} />
		</div>
		<div>
			<label>Premium: ₪{premium}</label>
			<input type="range" min="0" max="20" step="0.5" bind:value={premium} />
		</div>
	</div>
	<svg
		width={W}
		height={H}
		style="display:block; margin:auto; background:var(--paper); border:1px solid var(--line); border-radius:8px;"
	>
		<line
			x1="30"
			y1={plot.zeroY}
			x2={W - 10}
			y2={plot.zeroY}
			stroke="var(--line-strong)"
			stroke-dasharray="3 3"
		/>
		<line x1="30" y1="10" x2="30" y2={H - 20} stroke="var(--ink-3)" />
		<line
			x1={plot.pxStrike}
			y1="10"
			x2={plot.pxStrike}
			y2={H - 20}
			stroke="var(--gold)"
			stroke-dasharray="2 4"
		/>
		<text x={plot.pxStrike + 4} y="20" font-size="10" fill="var(--gold)">K = {strike}</text>
		<path d={plot.path} stroke="var(--accent)" stroke-width="2.5" fill="none" />
		<text x={W - 12} y={H - 6} font-size="10" text-anchor="end" fill="var(--ink-3)">
			Stock at expiry →
		</text>
	</svg>
	<div class="out" style="margin-top:10px"><small>Breakeven</small>₪{fmt(breakeven)}</div>
</div>
