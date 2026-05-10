<script lang="ts">
	let demandShift = $state(0);
	let supplyShift = $state(0);
	const W = 360,
		H = 240;

	let q = $derived((80 + demandShift * 15 + supplyShift * 15) / 2);
	let p = $derived(20 + q - supplyShift * 15);
	function px(qty: number) {
		return 30 + qty * 3;
	}
	function py(price: number) {
		return H - 20 - price * 1.8;
	}
	let d0 = $derived([px(0), py(100 + demandShift * 15)] as const);
	let d1 = $derived([px(100), py(demandShift * 15)] as const);
	let s0 = $derived([px(0), py(20 - supplyShift * 15)] as const);
	let s1 = $derived([px(100), py(120 - supplyShift * 15)] as const);
	function fmt(x: number, d = 2) {
		return x.toLocaleString(undefined, { minimumFractionDigits: d, maximumFractionDigits: d });
	}
</script>

<div class="widget">
	<div class="control-row">
		<div>
			<label>Demand shift: {demandShift > 0 ? '+' : ''}{demandShift}</label>
			<input type="range" min="-3" max="3" step="1" bind:value={demandShift} />
		</div>
		<div>
			<label>Supply shift: {supplyShift > 0 ? '+' : ''}{supplyShift}</label>
			<input type="range" min="-3" max="3" step="1" bind:value={supplyShift} />
		</div>
	</div>
	<svg
		width={W}
		height={H}
		style="display:block; margin:auto; background:var(--paper); border:1px solid var(--line); border-radius:8px;"
	>
		<line x1="30" y1={H - 20} x2={W - 10} y2={H - 20} stroke="var(--ink-3)" />
		<line x1="30" y1="10" x2="30" y2={H - 20} stroke="var(--ink-3)" />
		<text x={W - 10} y={H - 4} font-size="11" text-anchor="end" fill="var(--ink-3)">Quantity</text>
		<text x="6" y="14" font-size="11" fill="var(--ink-3)">Price</text>
		<line x1={d0[0]} y1={d0[1]} x2={d1[0]} y2={d1[1]} stroke="var(--blue)" stroke-width="2.5" />
		<line x1={s0[0]} y1={s0[1]} x2={s1[0]} y2={s1[1]} stroke="var(--green)" stroke-width="2.5" />
		<text x={d1[0] - 22} y={d1[1] + 14} font-size="12" fill="var(--blue)" font-weight="600">D</text>
		<text x={s1[0] - 22} y={s1[1] - 6} font-size="12" fill="var(--green)" font-weight="600">S</text>
		<line
			x1={px(q)}
			y1={py(p)}
			x2={px(q)}
			y2={H - 20}
			stroke="var(--accent)"
			stroke-dasharray="3 3"
		/>
		<line x1="30" y1={py(p)} x2={px(q)} y2={py(p)} stroke="var(--accent)" stroke-dasharray="3 3" />
		<circle cx={px(q)} cy={py(p)} r="5" fill="var(--accent)" />
	</svg>
	<div class="control-row" style="margin-top:8px">
		<div class="out"><small>Equilibrium Q</small>{fmt(q, 1)}</div>
		<div class="out"><small>Equilibrium P</small>₪{fmt(p, 1)}</div>
	</div>
</div>
