<script lang="ts">
	type Item = { id: string; label: string; side: 'L' | 'R'; body: string };
	const items: Item[] = [
		{
			id: 'ca',
			label: 'Current Assets',
			side: 'L',
			body: 'Cash, AR, Inventory, Prepaid expenses. Convertible to cash within 1 year.'
		},
		{
			id: 'lta',
			label: 'Long-term Assets',
			side: 'L',
			body: 'PP&E, Intangibles (incl. Goodwill), LT investments.'
		},
		{
			id: 'cl',
			label: 'Current Liabilities',
			side: 'R',
			body: 'AP, accrued expenses, ST debt, current portion of LT debt.'
		},
		{
			id: 'ltl',
			label: 'Long-term Liabilities',
			side: 'R',
			body: 'LT debt, lease obligations, deferred tax liabilities.'
		},
		{
			id: 'eq',
			label: 'Equity',
			side: 'R',
			body: 'Paid-in capital + Retained earnings. The residual claim of owners.'
		}
	];
	let pick = $state<string | null>(null);
	let sel = $derived(items.find((x) => x.id === pick));
</script>

<div class="widget">
	<div
		style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:14px; position:relative;"
	>
		<div
			style="padding:8px; background:var(--paper); border:1px solid var(--line-strong); border-radius:8px;"
		>
			<div
				style="font-weight:700; font-size:12px; color:var(--ink-3); text-align:center; margin-bottom:6px;"
			>
				ASSETS
			</div>
			{#each items.filter((x) => x.side === 'L') as it (it.id)}
				<button
					type="button"
					onclick={() => (pick = it.id)}
					style="display:block; width:100%; text-align:left; padding:10px 12px; background:{pick ===
					it.id
						? 'var(--accent-soft)'
						: 'var(--bg)'}; border:1.5px solid {pick === it.id
						? 'var(--accent)'
						: 'var(--line)'}; border-radius:8px; margin-bottom:6px; cursor:pointer; font-size:14px; font-weight:600;"
				>
					{it.label}
				</button>
			{/each}
		</div>
		<div
			style="padding:8px; background:var(--paper); border:1px solid var(--line-strong); border-radius:8px;"
		>
			<div
				style="font-weight:700; font-size:12px; color:var(--ink-3); text-align:center; margin-bottom:6px;"
			>
				LIABILITIES + EQUITY
			</div>
			{#each items.filter((x) => x.side === 'R') as it (it.id)}
				<button
					type="button"
					onclick={() => (pick = it.id)}
					style="display:block; width:100%; text-align:left; padding:10px 12px; background:{pick ===
					it.id
						? 'var(--accent-soft)'
						: it.id === 'eq'
							? 'var(--green-soft)'
							: 'var(--bg)'}; border:1.5px solid {pick === it.id
						? 'var(--accent)'
						: 'var(--line)'}; border-radius:8px; margin-bottom:6px; cursor:pointer; font-size:14px; font-weight:600;"
				>
					{it.label}
				</button>
			{/each}
		</div>
	</div>
	{#if sel}
		<div class="callout">
			<div class="t">{sel.label}</div>
			<p>{sel.body}</p>
		</div>
	{:else}
		<div style="text-align:center; color:var(--ink-3); font-size:13px;">
			Click a section to learn more.
		</div>
	{/if}
</div>
