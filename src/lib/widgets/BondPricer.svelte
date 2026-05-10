<script lang="ts">
	let face = $state(1000);
	let coupon = $state(5);
	let years = $state(10);
	let ytm = $state(5);
	function fmt(x: number, d = 2) {
		if (!isFinite(x)) return '—';
		return x.toLocaleString(undefined, { minimumFractionDigits: d, maximumFractionDigits: d });
	}
	let calc = $derived.by(() => {
		const c = (face * coupon) / 100;
		const y = ytm / 100;
		let price = 0;
		for (let t = 1; t <= years; t++) price += c / Math.pow(1 + y, t);
		price += face / Math.pow(1 + y, years);
		let dur = 0;
		for (let t = 1; t <= years; t++) dur += (t * c) / Math.pow(1 + y, t);
		dur += (years * face) / Math.pow(1 + y, years);
		dur = dur / price;
		const modDur = dur / (1 + y);
		return { price, dur, modDur };
	});
</script>

<div class="widget">
	<div class="control-row">
		<div>
			<label>Face (₪)</label>
			<input type="number" bind:value={face} />
		</div>
		<div>
			<label>Coupon (%)</label>
			<input type="number" step="0.5" bind:value={coupon} />
		</div>
	</div>
	<div class="control-row">
		<div>
			<label>Years to maturity: {years}</label>
			<input type="range" min="1" max="30" bind:value={years} />
		</div>
		<div>
			<label>YTM: {ytm.toFixed(1)}%</label>
			<input type="range" min="0" max="15" step="0.25" bind:value={ytm} />
		</div>
	</div>
	<div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:8px;">
		<div class="out"><small>Bond Price</small>₪{fmt(calc.price, 2)}</div>
		<div class="out"><small>Mac. Duration</small>{fmt(calc.dur, 2)}</div>
		<div class="out"><small>Mod. Duration</small>{fmt(calc.modDur, 2)}</div>
	</div>
	<div style="font-size:12px; color:var(--ink-3); margin-top:8px; text-align:center;">
		ΔP/P ≈ −{fmt(calc.modDur, 2)} × Δy. So a 1% yield rise drops price ~{fmt(calc.modDur, 1)}%.
	</div>
</div>
