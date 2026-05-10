<script lang="ts">
	import type { NumericPracticeCard } from '$lib/data/types';
	import { tx, type Locale } from '$lib/i18n/locale';
	import { t } from '$lib/i18n/strings';
	import Bidi from '../Bidi.svelte';
	let {
		card,
		locale,
		onResolve
	}: { card: NumericPracticeCard; locale: Locale; onResolve?: (ok: boolean) => void } = $props();
	let val = $state('');
	let done = $state(false);
	let right = $state(false);

	function check() {
		const v = parseFloat(val.replace(/,/g, ''));
		const ok = !isNaN(v) && Math.abs(v - card.answer) <= (card.tolerance ?? 0.5);
		right = ok;
		done = true;
		onResolve?.(ok);
	}
</script>

<div>
	<div class="eyebrow">{t('lesson.tryIt', locale)}</div>
	<h2><Bidi text={tx(card.title, locale)} /></h2>
	{#if card.body}<p><Bidi text={tx(card.body, locale)} /></p>{/if}
	<label style="display:block; font-weight:600; font-size:13px; margin-bottom:4px;">
		{#if card.label}
			<Bidi text={tx(card.label, locale)} />
		{:else}
			{t('lesson.answerLabel', locale)}
		{/if}
	</label>
	<div class="numeric-input">
		{#if card.prefix}<span class="prefix">{card.prefix}</span>{/if}
		<input type="text" inputmode="decimal" bind:value={val} oninput={() => (done = false)} dir="ltr" />
		{#if card.suffix}<span class="suffix">{card.suffix}</span>{/if}
	</div>
	{#if !done}
		<button class="btn primary" onclick={check} disabled={!val.trim()}>
			{t('lesson.checkAnswer', locale)}
		</button>
	{:else}
		<div
			class="callout {right ? '' : 'warn'}"
			style={right ? 'background:var(--green-soft); border-left-color:var(--green)' : ''}
		>
			<div class="t">{right ? t('lesson.correct', locale) : t('lesson.notQuite', locale)}</div>
			<p>
				{t('lesson.answer', locale)}
				<b>{card.prefix ?? ''}{card.answer.toLocaleString()}{card.suffix ?? ''}</b>.
				{#if card.hint}<Bidi text={tx(card.hint, locale)} />{/if}
			</p>
		</div>
	{/if}
</div>
