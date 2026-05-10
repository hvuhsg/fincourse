<script lang="ts">
	import type { Module } from '$lib/data/types';
	import QuizQuestion from './QuizQuestion.svelte';
	import { gradeQuestion } from '$lib/grade';
	import { submitQuiz } from '$lib/progress.svelte';
	import { tx, type Locale } from '$lib/i18n/locale';
	import { t } from '$lib/i18n/strings';
	import Bidi from './Bidi.svelte';

	let { module: mod, locale, onExit }: { module: Module; locale: Locale; onExit: () => void } =
		$props();
	let qs = $derived(mod.quiz.questions);
	let answers = $state<Record<number, any>>({});
	let submitted = $state(false);
	let score = $derived(qs.reduce((s, q, i) => s + (gradeQuestion(q, answers[i]) ? 1 : 0), 0));
	let pct = $derived(Math.round((score / qs.length) * 100));
	let passed = $derived(pct >= 60);
	let allAnswered = $derived(qs.every((_, i) => answers[i] !== undefined && answers[i] !== ''));

	async function submit() {
		submitted = true;
		await submitQuiz(mod.id, score, qs.length);
	}

	function retake() {
		answers = {};
		submitted = false;
	}
</script>

{#if submitted}
	<div>
		<div class="exam-result {passed ? 'pass' : 'fail'}" style="margin-bottom:20px">
			<div class="eyebrow">{t('quiz.result', locale, { title: tx(mod.title, locale) })}</div>
			<div class="score">{score}/{qs.length}</div>
			<div class="pct">
				{pct}% — {passed ? t('quiz.passed', locale) : t('quiz.failed', locale)}
			</div>
			<div style="margin-top:18px; display:flex; gap:10px; justify-content:center;">
				<button class="btn ghost" onclick={retake}>{t('quiz.retake', locale)}</button>
				<button class="btn primary" onclick={onExit}>{t('quiz.backToModule', locale)}</button>
			</div>
		</div>
		<h3 style="font-family:var(--font-display); margin-bottom:12px;">
			{t('quiz.review', locale)}
		</h3>
		{#each qs as q, i (i)}
			<QuizQuestion {q} idx={i} answer={answers[i]} setAnswer={() => {}} {locale} locked showAnswer />
		{/each}
	</div>
{:else}
	<div>
		<div style="margin-bottom:20px">
			<div class="eyebrow">{t('quiz.eyebrow', locale)}</div>
			<h1 style="font-family:var(--font-display); font-size:32px; margin:4px 0 6px;">
				<Bidi text={tx(mod.title, locale)} />
			</h1>
			<p class="muted" style="margin:0">{t('quiz.intro', locale, { n: qs.length })}</p>
		</div>
		{#each qs as q, i (i)}
			<QuizQuestion
				{q}
				idx={i}
				answer={answers[i]}
				setAnswer={(v) => (answers = { ...answers, [i]: v })}
				{locale}
			/>
		{/each}
		<div style="margin-top:24px; display:flex; gap:10px; justify-content:space-between;">
			<button class="btn ghost" onclick={onExit}>{t('lesson.back', locale)}</button>
			<button class="btn primary lg" onclick={submit} disabled={!allAnswered}>
				{t('quiz.submit', locale)}
			</button>
		</div>
	</div>
{/if}
