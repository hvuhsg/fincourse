<script lang="ts">
	import { untrack } from 'svelte';
	import type { FormulaCard, FormulaVariable } from '$lib/data/types';
	import { tx, type Locale } from '$lib/i18n/locale';
	import { t } from '$lib/i18n/strings';
	import Bidi from '../Bidi.svelte';

	let { card, locale }: { card: FormulaCard; locale: Locale } = $props();

	let activePart = $state<string | null>(null);
	let values = $state<Record<string, number>>(untrack(() => initValues(card.variables)));

	function initValues(vars?: FormulaVariable[]): Record<string, number> {
		const o: Record<string, number> = {};
		if (vars) for (const v of vars) o[v.id] = v.default;
		return o;
	}

	let active = $derived(card.parts.find((p) => p.id === activePart) ?? null);

	let result = $derived.by(() => {
		if (!card.compute) return null;
		const r = (values['rate'] ?? 0) / 100;
		const n = values['n'] ?? 0;
		if (card.compute === 'fv-compound') {
			const pv = values['PV'] ?? 0;
			return pv * Math.pow(1 + r, n);
		}
		if (card.compute === 'growth-factor') {
			return Math.pow(1 + r, n);
		}
		return null;
	});

	function fmt(x: number): string {
		if (!isFinite(x)) return '—';
		const d = card.outputDecimals ?? 0;
		return x.toLocaleString(undefined, {
			minimumFractionDigits: d,
			maximumFractionDigits: d
		});
	}

	function onPartClick(id: string | undefined) {
		if (!id) return;
		activePart = activePart === id ? null : id;
	}
</script>

<div>
	{#if card.eyebrow}<div class="eyebrow"><Bidi text={tx(card.eyebrow, locale)} /></div>{/if}
	<h2><Bidi text={tx(card.title, locale)} /></h2>
	{#if card.body}<p><Bidi text={tx(card.body, locale)} /></p>{/if}

	<div class="formula-card">
		<div class="formula formula-interactive" dir="ltr">
			{#each card.segments as seg, i (i)}
				{#if seg.part}
					<button
						type="button"
						class="part"
						class:active={activePart === seg.part}
						class:dim={activePart !== null && activePart !== seg.part}
						onclick={() => onPartClick(seg.part)}
						aria-pressed={activePart === seg.part}
					>{seg.text}</button>
				{:else}
					<span class="plain">{seg.text}</span>
				{/if}
			{/each}
			{#if card.compute && result !== null && card.outputPart}
				<span class="result-pill" aria-live="polite">
					{card.outputPart} ≈ {card.outputPrefix ?? ''}{fmt(result)}{card.outputSuffix ?? ''}
				</span>
			{/if}
		</div>

		<div class="part-explainer" class:empty={!active}>
			{#if active}
				<div class="part-label"><Bidi text={tx(active.label, locale)} /></div>
				<p><Bidi text={tx(active.body, locale)} /></p>
			{:else}
				<p class="hint-text">{t('formula.tapHint', locale)}</p>
			{/if}
		</div>

		{#if card.variables && card.variables.length > 0}
			<div class="formula-vars">
				{#each card.variables as v (v.id)}
					<div
						class="var-row"
						class:highlight={activePart === v.id}
					>
						<label>
							<span class="var-name">{v.id}</span>
							{#if v.label}— <Bidi text={tx(v.label, locale)} />{/if}
						</label>
						<div class="var-control">
							<input
								type="range"
								min={v.min}
								max={v.max}
								step={v.step}
								bind:value={values[v.id]}
							/>
							<output>
								{v.prefix ?? ''}{values[v.id].toLocaleString()}{v.suffix ?? ''}
							</output>
						</div>
					</div>
				{/each}
			</div>
		{/if}
	</div>
</div>

<style>
	.formula-card {
		margin-top: 8px;
	}
	.formula-interactive {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0;
		padding: 18px 20px;
		position: relative;
	}
	.formula-interactive .plain {
		white-space: pre;
	}
	.formula-interactive .part {
		appearance: none;
		background: transparent;
		border: none;
		color: inherit;
		font: inherit;
		padding: 2px 4px;
		margin: 0 1px;
		border-radius: 6px;
		cursor: pointer;
		transition: background 120ms, color 120ms, opacity 120ms, box-shadow 120ms;
		white-space: pre;
	}
	.formula-interactive .part:hover {
		background: var(--accent-soft);
	}
	.formula-interactive .part.active {
		background: var(--accent-soft);
		color: var(--accent-2);
		box-shadow: 0 0 0 2px var(--accent);
	}
	.formula-interactive .part.dim {
		opacity: 0.4;
	}
	.formula-interactive .result-pill {
		margin-inline-start: auto;
		font-family: var(--font-body);
		font-size: 13px;
		font-weight: 600;
		color: var(--accent-2);
		background: var(--accent-soft);
		padding: 4px 10px;
		border-radius: 999px;
		white-space: nowrap;
	}
	.part-explainer {
		margin-top: 12px;
		padding: 14px 16px;
		border: 1px solid var(--line);
		border-radius: 12px;
		background: var(--bg);
		min-height: 64px;
	}
	.part-explainer.empty {
		background: transparent;
		border-style: dashed;
	}
	.part-label {
		font-weight: 600;
		font-size: 14px;
		color: var(--accent-2);
		margin-bottom: 6px;
		text-transform: uppercase;
		letter-spacing: 0.04em;
	}
	.part-explainer p {
		margin: 0;
		font-size: 15px;
		line-height: 1.55;
	}
	.hint-text {
		color: var(--ink-3);
		font-style: italic;
	}
	.formula-vars {
		margin-top: 14px;
		display: grid;
		gap: 10px;
	}
	.var-row {
		display: grid;
		grid-template-columns: minmax(140px, 1fr) 2fr;
		align-items: center;
		gap: 12px;
		padding: 8px 12px;
		border-radius: 10px;
		border: 1px solid transparent;
		transition: background 120ms, border-color 120ms;
	}
	.var-row.highlight {
		background: var(--accent-soft);
		border-color: var(--accent);
	}
	.var-row label {
		font-size: 14px;
		color: var(--ink-2);
	}
	.var-name {
		font-family: var(--font-display);
		font-weight: 700;
		color: var(--accent-2);
	}
	.var-control {
		display: flex;
		gap: 10px;
		align-items: center;
	}
	.var-control input[type='range'] {
		flex: 1;
	}
	.var-control output {
		font-family: var(--font-body);
		font-variant-numeric: tabular-nums;
		font-weight: 600;
		min-width: 80px;
		text-align: end;
	}
	@media (max-width: 600px) {
		.formula-interactive .result-pill {
			margin-inline-start: 0;
			margin-top: 8px;
			width: 100%;
			text-align: center;
		}
		.var-row {
			grid-template-columns: 1fr;
			gap: 6px;
		}
	}
</style>
