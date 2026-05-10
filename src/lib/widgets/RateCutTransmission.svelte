<script lang="ts">
	let step = $state(0);
	const steps = [
		{
			t: 'BoI cuts policy rate by 25 bp',
			d: 'The interbank lending rate falls. Banks pay less to borrow short-term reserves.'
		},
		{
			t: 'Short-term yields fall',
			d: 'Treasury bills (Makam) yields drop. Money-market funds adjust.'
		},
		{
			t: 'Long-term yields drift down',
			d: 'Bond prices rise across the curve. Mortgages get cheaper for new borrowers.'
		},
		{
			t: 'Equity prices rise',
			d: 'Lower discount rate ⇒ higher PV of future cash flows. Growth stocks benefit most.'
		},
		{
			t: 'Shekel weakens',
			d: 'Lower yields ⇒ less appeal for foreign capital ⇒ ILS depreciates against USD/EUR.'
		},
		{
			t: 'Loan demand picks up',
			d: 'Cheaper credit ⇒ more business investment & consumer borrowing. Real economy responds 6–18 months later.'
		}
	];
</script>

<div class="widget">
	<div style="display:flex; gap:6px; margin-bottom:14px;">
		{#each steps as _, i (i)}
			<div
				style="flex:1; height:6px; border-radius:3px; background: {i <= step
					? 'var(--accent)'
					: 'var(--line)'}"
			></div>
		{/each}
	</div>
	<div style="min-height:100px">
		<div style="font-family:var(--font-display); font-size:22px; margin-bottom:6px;">
			{steps[step].t}
		</div>
		<p style="margin:0; color:var(--ink-2); font-size:14px; line-height:1.5">{steps[step].d}</p>
	</div>
	<div style="display:flex; gap:10px; margin-top:14px; justify-content:space-between;">
		<button
			class="btn ghost sm"
			onclick={() => (step = Math.max(0, step - 1))}
			disabled={step === 0}>← Back</button
		>
		<span style="color:var(--ink-3); font-size:13px;"
			>Step {step + 1} of {steps.length}</span
		>
		<button
			class="btn primary sm"
			onclick={() => (step = Math.min(steps.length - 1, step + 1))}
			disabled={step === steps.length - 1}>Next →</button
		>
	</div>
</div>
