<script lang="ts">
	let principal = $state(2_000_000);
	let rate = $state(4.5);
	let years = $state(25);

	function fmt(x: number, d = 0) {
		if (!isFinite(x)) return '—';
		return x.toLocaleString(undefined, { minimumFractionDigits: d, maximumFractionDigits: d });
	}

	let calc = $derived.by(() => {
		const months = years * 12;
		const r = rate / 100 / 12;
		const monthly =
			r === 0 ? principal / months : (principal * r) / (1 - Math.pow(1 + r, -months));
		// Year-by-year breakdown
		let bal = principal;
		const yearly: { year: number; principal: number; interest: number; endBal: number }[] = [];
		for (let y = 1; y <= years; y++) {
			let interestPaid = 0,
				principalPaid = 0;
			for (let m = 0; m < 12; m++) {
				const i = bal * r;
				const p = monthly - i;
				interestPaid += i;
				principalPaid += p;
				bal -= p;
			}
			yearly.push({ year: y, principal: principalPaid, interest: interestPaid, endBal: Math.max(0, bal) });
		}
		const totalInterest = yearly.reduce((s, y) => s + y.interest, 0);
		return { monthly, yearly, totalInterest };
	});

	const W = 380,
		H = 200;
	let yMax = $derived(Math.max(...calc.yearly.map((y) => y.principal + y.interest), 1));
	let bw = $derived((W - 50) / years);
</script>

<div class="widget">
	<div class="control-row">
		<div>
			<label>Loan (₪)</label>
			<input type="number" bind:value={principal} min="0" step="50000" />
		</div>
		<div>
			<label>Rate: {rate.toFixed(2)}%</label>
			<input type="range" min="1" max="10" step="0.25" bind:value={rate} />
		</div>
	</div>
	<div class="control-row">
		<div>
			<label>Years: {years}</label>
			<input type="range" min="5" max="35" bind:value={years} />
		</div>
		<div class="out"><small>Monthly payment</small>₪{fmt(calc.monthly, 0)}</div>
	</div>
	<svg
		width={W}
		height={H}
		style="display:block; margin:6px auto; background:var(--paper); border:1px solid var(--line); border-radius:8px;"
	>
		<line x1="38" y1={H - 22} x2={W - 10} y2={H - 22} stroke="var(--ink-3)" />
		<line x1="38" y1="10" x2="38" y2={H - 22} stroke="var(--ink-3)" />
		<text x={W - 10} y={H - 6} font-size="10" text-anchor="end" fill="var(--ink-3)">Year</text>
		<text x="6" y="14" font-size="10" fill="var(--ink-3)">₪/yr</text>
		{#each calc.yearly as y, i (i)}
			{@const total = y.principal + y.interest}
			{@const h = ((total / yMax) * (H - 36)).toFixed(1)}
			{@const interestH = ((y.interest / yMax) * (H - 36)).toFixed(1)}
			{@const x0 = 40 + bw * i}
			<rect
				x={x0.toFixed(1)}
				y={(H - 22 - +h).toFixed(1)}
				width={(bw - 1.5).toFixed(1)}
				height={interestH}
				fill="var(--red)"
				opacity="0.85"
			/>
			<rect
				x={x0.toFixed(1)}
				y={(H - 22 - +h + +interestH).toFixed(1)}
				width={(bw - 1.5).toFixed(1)}
				height={(+h - +interestH).toFixed(1)}
				fill="var(--green)"
				opacity="0.85"
			/>
		{/each}
		<rect x={W - 90} y="14" width="10" height="10" fill="var(--green)" />
		<text x={W - 76} y="23" font-size="10" fill="var(--ink-3)">Principal</text>
		<rect x={W - 90} y="28" width="10" height="10" fill="var(--red)" />
		<text x={W - 76} y="37" font-size="10" fill="var(--ink-3)">Interest</text>
	</svg>
	<div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
		<div class="out"><small>Total paid</small>₪{fmt(calc.monthly * years * 12, 0)}</div>
		<div class="out" style="border-color:var(--red)">
			<small style="color:var(--red)">Total interest</small>₪{fmt(calc.totalInterest, 0)}
		</div>
	</div>
	<div style="font-size:12px; color:var(--ink-3); margin-top:8px; text-align:center;">
		Early years are mostly interest. Principal payments grow as the balance shrinks.
	</div>
</div>
