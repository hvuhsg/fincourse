<script lang="ts">
	import type { ExampleCard } from '$lib/data/types';
	import { tx, type Locale } from '$lib/i18n/locale';
	import { t } from '$lib/i18n/strings';
	import Bidi from '../Bidi.svelte';
	let { card, locale }: { card: ExampleCard; locale: Locale } = $props();
	let step = $state(0);
</script>

<div class="example">
	<h2><Bidi text={tx(card.title, locale)} /></h2>
	<div class="problem">
		<b>{t('lesson.problem', locale)}</b> <Bidi text={tx(card.problem, locale)} />
	</div>
	{#each card.steps.slice(0, step + 1) as s, i (i)}
		<div class="step celebrate">
			<div class="n">{i + 1}</div>
			<div>
				<div class="lbl"><Bidi text={tx(s.label, locale)} /></div>
				<div class="body"><Bidi text={tx(s.body, locale)} /></div>
				{#if s.formula}
					<div class="formula" dir="ltr"><Bidi text={tx(s.formula, locale)} /></div>
				{/if}
			</div>
		</div>
	{/each}
	{#if step < card.steps.length - 1}
		<button
			class="btn primary sm"
			style="margin-top:14px; align-self:flex-start"
			onclick={() => (step += 1)}
		>
			{t('lesson.revealNext', locale)}
		</button>
	{:else}
		<div class="answer">
			{t('lesson.answer', locale)} <Bidi text={tx(card.answer, locale)} />
		</div>
	{/if}
</div>
