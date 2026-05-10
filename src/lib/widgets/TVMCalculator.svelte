<script lang="ts">
	let pv = $state(10000);
	let r = $state(7);
	let n = $state(20);
	let fv = $derived(pv * Math.pow(1 + r / 100, n));
	let doubleYrs = $derived(Math.log(2) / Math.log(1 + r / 100));
	function fmt(x: number, d = 2) {
		if (!isFinite(x)) return '—';
		return x.toLocaleString(undefined, { minimumFractionDigits: d, maximumFractionDigits: d });
	}
</script>

<div class="widget">
	<div class="control-row">
		<div>
			<label>Present Value (₪)</label>
			<input type="number" bind:value={pv} />
		</div>
		<div>
			<label>Rate (%/yr)</label>
			<input type="number" step="0.5" bind:value={r} />
		</div>
	</div>
	<div class="control-row">
		<div>
			<label>Years: {n}</label>
			<input type="range" min="1" max="50" bind:value={n} />
		</div>
		<div class="out"><small>Future Value</small>₪{fmt(fv, 0)}</div>
	</div>
	<div style="font-size:13px; color:var(--ink-3); margin-top:6px;">
		Money doubles every <b>{fmt(doubleYrs, 1)} years</b> at this rate (Rule of 72 estimate: {fmt(
			72 / r,
			1
		)} yrs).
	</div>
</div>
