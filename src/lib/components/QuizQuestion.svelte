<script lang="ts">
	import type { Question } from '$lib/data/types';
	import { tx, type Locale } from '$lib/i18n/locale';
	import { t } from '$lib/i18n/strings';
	import Bidi from './Bidi.svelte';

	let {
		q,
		idx,
		answer,
		setAnswer,
		locale,
		locked = false,
		showAnswer = false
	}: {
		q: Question;
		idx: number;
		answer: any;
		setAnswer: (v: any) => void;
		locale: Locale;
		locked?: boolean;
		showAnswer?: boolean;
	} = $props();

	let numericResult = $derived.by(() => {
		if (q.type !== 'numeric') return null;
		const v = parseFloat(String(answer ?? '').replace(/,/g, ''));
		return !isNaN(v) && Math.abs(v - q.answer) <= (q.tolerance ?? 0.5);
	});
</script>

{#if q.type === 'numeric'}
	<div class="quiz-q">
		<div class="qhead">
			<div class="qn">{idx + 1}</div>
			<div class="qtxt"><Bidi text={tx(q.question, locale)} /></div>
		</div>
		<div class="numeric-input">
			{#if q.prefix}<span class="prefix">{q.prefix}</span>{/if}
			<input
				type="text"
				inputmode="decimal"
				value={answer ?? ''}
				disabled={locked}
				dir="ltr"
				oninput={(e) => setAnswer((e.target as HTMLInputElement).value)}
			/>
			{#if q.suffix}<span class="suffix">{q.suffix}</span>{/if}
		</div>
		{#if showAnswer}
			<div class="explain">
				<b>
					{numericResult
						? t('quiz.numericCorrect', locale)
						: t('quiz.numericAnswer', locale, { a: q.answer })}
				</b>
				{#if q.explanation}<Bidi text={tx(q.explanation, locale)} />{/if}
			</div>
		{/if}
	</div>
{:else}
	<div class="quiz-q">
		<div class="qhead">
			<div class="qn">{idx + 1}</div>
			<div class="qtxt"><Bidi text={tx(q.question, locale)} /></div>
		</div>
		{#each q.choices as c, i (i)}
			{@const sel = answer === i}
			{@const cls = showAnswer
				? 'choice ' + (i === q.correct ? 'correct' : sel ? 'wrong' : '')
				: 'choice ' + (sel ? 'selected' : '')}
			<button
				type="button"
				class={cls}
				style="width:100%; text-align:start;"
				onclick={() => {
					if (!locked) setAnswer(i);
				}}
			>
				<div class="letter">{'ABCD'[i]}</div>
				<div><Bidi text={tx(c, locale)} /></div>
			</button>
		{/each}
		{#if showAnswer && q.explanation}
			<div class="explain"><Bidi text={tx(q.explanation, locale)} /></div>
		{/if}
	</div>
{/if}
