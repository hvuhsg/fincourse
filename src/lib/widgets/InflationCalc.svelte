<script lang="ts">
	let nominal = $state(5);
	let inflation = $state(3);
	let years = $state(20);
	let amount = $state(10000);

	const W = 380,
		H = 180;

	function fmt(x: number, d = 0) {
		return x.toLocaleString(undefined, { minimumFractionDigits: d, maximumFractionDigits: d });
	}

	let realRate = $derived(((1 + nominal / 100) / (1 + inflation / 100) - 1) * 100);
	let approxReal = $derived(nominal - inflation);

	let series = $derived.by(() => {
		const nom: [number, number][] = [];
		const real: [number, number][] = [];
		for (let t = 0; t <= years; t++) {
			nom.push([t, amount * Math.pow(1 + nominal / 100, t)]);
			real.push([t, (amount * Math.pow(1 + nominal / 100, t)) / Math.pow(1 + inflation / 100, t)]);
		}
		return { nom, real };
	});

	let yMax = $derived(Math.max(series.nom[years][1], amount));

	function px(t: number) {
		return 38 + (t / years) * (W - 50);
	}
	function py(v: number) {
		return H - 22 - (v / yMax) * (H - 40);
	}

	let pathNom = $derived(
		series.nom.map((p, i) => (i === 0 ? 'M' : 'L') + px(p[0]).toFixed(1) + ' ' + py(p[1]).toFixed(1)).join(' ')
	);
	let pathReal = $derived(
		series.real.map((p, i) => (i === 0 ? 'M' : 'L') + px(p[0]).toFixed(1) + ' ' + py(p[1]).toFixed(1)).join(' ')
	);
</script>

<div class="widget">
	<div class="control-row">
		<div>
			<label>Nominal rate: {nominal.toFixed(1)}%</label>
			<input type="range" min="0" max="15" step="0.25" bind:value={nominal} />
		</div>
		<div>
			<label>Inflation: {inflation.toFixed(1)}%</label>
			<input type="range" min="0" max="15" step="0.25" bind:value={inflation} />
		</div>
	</div>
	<div class="control-row">
		<div>
			<label>Initial amount (₪)</label>
			<input type="number" bind:value={amount} step="1000" />
		</div>
		<div>
			<label>Years: {years}</label>
			<input type="range" min="5" max="40" bind:value={years} />
		</div>
	</div>
	<svg
		width={W}
		height={H}
		style="display:block; margin:6px auto; background:var(--paper); border:1px solid var(--line); border-radius:8px;"
	>
		<line x1="38" y1={H - 22} x2={W - 10} y2={H - 22} stroke="var(--ink-3)" />
		<line x1="38" y1="10" x2="38" y2={H - 22} stroke="var(--ink-3)" />
		<line x1="38" y1={py(amount)} x2={W - 10} y2={py(amount)} stroke="var(--line-strong)" stroke-dasharray="3 3" />
		<text x={W - 12} y={py(amount) - 4} font-size="9" text-anchor="end" fill="var(--ink-3)">starting ₪</text>
		<path d={pathNom} stroke="var(--accent)" stroke-width="2.5" fill="none" />
		<path d={pathReal} stroke="var(--blue)" stroke-width="2.5" fill="none" />
		<text x={W - 12} y={H - 6} font-size="10" text-anchor="end" fill="var(--ink-3)">Years</text>
	</svg>
	<div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
		<div class="out" style="border-color:var(--accent)">
			<small style="color:var(--accent)">Nominal final</small>₪{fmt(series.nom[years][1])}
		</div>
		<div class="out" style="border-color:var(--blue)">
			<small style="color:var(--blue)">Real (today's ₪)</small>₪{fmt(series.real[years][1])}
		</div>
	</div>
	<div class="out" style="margin-top:8px; border-color: {realRate < 0 ? 'var(--red)' : 'var(--green)'}">
		<small style="color: {realRate < 0 ? 'var(--red)' : 'var(--green)'}">Real rate (Fisher)</small>
		{realRate.toFixed(2)}% per year &nbsp;<span style="font-size:11px; color:var(--ink-3)">(approx: {approxReal.toFixed(1)}%)</span>
	</div>
	<div style="font-size:12px; color:var(--ink-3); margin-top:8px; text-align:center;">
		(1 + r<sub>real</sub>) = (1 + r<sub>nom</sub>) / (1 + π). Negative real rate ⇒ purchasing power shrinking.
	</div>
</div>
