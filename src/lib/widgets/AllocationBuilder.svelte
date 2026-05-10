<script lang="ts">
	let stocks = $state(60);
	let bonds = $state(30);
	let cash = $derived(Math.max(0, 100 - stocks - bonds));
	let expRet = $derived(stocks * 0.08 + bonds * 0.04 + cash * 0.02);
	let sigma = $derived(
		Math.sqrt(stocks * stocks * 0.0225 + bonds * bonds * 0.0036 + 2 * stocks * bonds * 0.1 * 0.15 * 0.06) /
			100
	);

	function fmt(x: number, d = 2) {
		return x.toLocaleString(undefined, { minimumFractionDigits: d, maximumFractionDigits: d });
	}

	function onStocks(e: Event) {
		const v = +(e.target as HTMLInputElement).value;
		stocks = v;
		if (v + bonds > 100) bonds = 100 - v;
	}
	function onBonds(e: Event) {
		const v = +(e.target as HTMLInputElement).value;
		bonds = v;
		if (v + stocks > 100) stocks = 100 - v;
	}
</script>

<div class="widget">
	<div class="control-row">
		<div>
			<label>Equities: {stocks}%</label>
			<input type="range" min="0" max="100" value={stocks} oninput={onStocks} />
		</div>
		<div>
			<label>Bonds: {bonds}%</label>
			<input type="range" min="0" max="100" value={bonds} oninput={onBonds} />
		</div>
	</div>
	<div
		style="display:flex; height:32px; border-radius:8px; overflow:hidden; border:1px solid var(--line-strong); margin-bottom:12px;"
	>
		<div
			style="width:{stocks}%; background:var(--accent); color:white; display:grid; place-items:center; font-size:12px; font-weight:600;"
		>
			{stocks > 10 ? stocks + '%' : ''}
		</div>
		<div
			style="width:{bonds}%; background:var(--blue); color:white; display:grid; place-items:center; font-size:12px; font-weight:600;"
		>
			{bonds > 10 ? bonds + '%' : ''}
		</div>
		<div
			style="width:{cash}%; background:var(--ink-3); color:white; display:grid; place-items:center; font-size:12px; font-weight:600;"
		>
			{cash > 10 ? cash + '% cash' : ''}
		</div>
	</div>
	<div class="control-row">
		<div class="out"><small>Expected return</small>{fmt(expRet / 100 * 100, 2)}%</div>
		<div class="out"><small>Approx. risk (σ)</small>{fmt(sigma * 100, 1)}%</div>
	</div>
</div>
