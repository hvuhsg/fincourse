<script lang="ts">
	import type { CheckCard } from '$lib/data/types';
	import { tx, type Locale } from '$lib/i18n/locale';
	import { t } from '$lib/i18n/strings';
	import Bidi from '../Bidi.svelte';
	let {
		card,
		locale,
		onResolve
	}: { card: CheckCard; locale: Locale; onResolve?: (ok: boolean) => void } = $props();
	let pick = $state<number | null>(null);
	let q = $derived(card.q);
	let right = $derived(pick === q.correct);

	function choose(i: number) {
		if (pick !== null) return;
		pick = i;
		onResolve?.(i === q.correct);
	}
</script>

<div>
	<div class="eyebrow">{t('lesson.quickCheck', locale)}</div>
	<h2 style="font-size:24px"><Bidi text={tx(q.question, locale)} /></h2>
	<div style="margin-top:8px">
		{#each q.choices as c, i (i)}
			<button
				type="button"
				class="choice {pick === null ? '' : i === q.correct ? 'correct' : pick === i ? 'wrong' : ''}"
				style="width:100%; text-align:start;"
				onclick={() => choose(i)}
			>
				<div class="letter">{'ABCD'[i]}</div>
				<div><Bidi text={tx(c, locale)} /></div>
			</button>
		{/each}
	</div>
	{#if pick !== null && q.explanation}
		<div class="explain">
			<b>{right ? t('lesson.correctShort', locale) : t('lesson.notQuiteShort', locale)}</b>
			<Bidi text={tx(q.explanation, locale)} />
		</div>
	{/if}
</div>
