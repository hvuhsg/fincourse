<script lang="ts">
	import { EXAM, MODULES } from '$lib/data';
	import QuizQuestion from '$lib/components/QuizQuestion.svelte';
	import { gradeQuestion } from '$lib/grade';
	import { submitExam } from '$lib/progress.svelte';
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import { tx } from '$lib/i18n/locale';
	import { t } from '$lib/i18n/strings';

	const exam = EXAM;
	const qs = exam.questions;

	let locale = $derived(page.data.locale);

	let answers = $state<Record<number, any>>({});
	let submitted = $state(false);
	let seconds = $state(exam.timeLimitMinutes * 60);
	const startSeconds = exam.timeLimitMinutes * 60;

	let score = $derived(qs.reduce((s, q, i) => s + (gradeQuestion(q, answers[i]) ? 1 : 0), 0));
	let pct = $derived(Math.round((score / qs.length) * 100));
	let passed = $derived(pct >= exam.passingScore);
	let mins = $derived(Math.floor(seconds / 60));
	let secs = $derived(seconds % 60);
	let answered = $derived(
		Object.values(answers).filter((v) => v !== undefined && v !== '').length
	);

	let perModule = $derived.by(() => {
		const byMod: Record<string, { right: number; total: number }> = {};
		qs.forEach((q, i) => {
			const m = q.module || 'other';
			byMod[m] = byMod[m] || { right: 0, total: 0 };
			byMod[m].total += 1;
			if (gradeQuestion(q, answers[i])) byMod[m].right += 1;
		});
		return byMod;
	});

	onMount(() => {
		const tm = setInterval(() => {
			if (submitted) return;
			seconds = seconds - 1;
			if (seconds <= 0) {
				seconds = 0;
				submit();
			}
		}, 1000);
		return () => clearInterval(tm);
	});

	async function submit() {
		if (submitted) return;
		submitted = true;
		const used = startSeconds - seconds;
		await submitExam(score, qs.length, used, perModule);
	}

	function retake() {
		answers = {};
		submitted = false;
		seconds = startSeconds;
	}

	function modTitle(id: string) {
		const m = MODULES.find((x) => x.id === id);
		return m ? tx(m.title, locale) : id;
	}
</script>

<div class="exam-stage">
	{#if submitted}
		<div class="exam-result {passed ? 'pass' : 'fail'}">
			<div class="eyebrow">{t('exam.eyebrow', locale)}</div>
			<div class="score">{score}/{qs.length}</div>
			<div class="pct">
				{pct}% — {passed ? t('exam.passed', locale) : t('exam.failed', locale)}
			</div>
			<div class="breakdown">
				{#each Object.entries(perModule) as [k, v] (k)}
					<div class="row">
						<div style="flex:1; font-weight:600">{modTitle(k)}</div>
						<div
							style="color: {v.right / v.total >= 0.6 ? 'var(--green)' : 'var(--red)'}; font-weight:600;"
						>
							{v.right}/{v.total}
						</div>
					</div>
				{/each}
			</div>
			<div style="margin-top:18px; display:flex; gap:10px; justify-content:center;">
				<button class="btn ghost" onclick={retake}>{t('exam.retake', locale)}</button>
				<button class="btn primary" onclick={() => goto('/')}>
					{t('exam.dashboard', locale)}
				</button>
			</div>
		</div>
		<h3 style="font-family:var(--font-display); margin: 30px 0 12px;">
			{t('quiz.review', locale)}
		</h3>
		{#each qs as q, i (i)}
			<QuizQuestion {q} idx={i} answer={answers[i]} setAnswer={() => {}} {locale} locked showAnswer />
		{/each}
	{:else}
		<div class="exam-head">
			<div>
				<div class="eyebrow">{t('exam.eyebrow', locale)}</div>
				<div style="font-weight:600">
					{t('exam.answered', locale, { n: answered, total: qs.length })}
				</div>
			</div>
			<div class="timer {seconds < 600 ? 'warn' : ''}">
				{mins}:{String(secs).padStart(2, '0')}
			</div>
			<button class="btn primary" onclick={submit} disabled={answered === 0}>
				{t('exam.submit', locale)}
			</button>
		</div>
		<div style="margin-bottom:14px; font-size:13px; color:var(--ink-3);">
			{tx(exam.description, locale)}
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
		<div style="margin-top:20px; display:flex; justify-content:space-between;">
			<a class="btn ghost" href="/">{t('exam.cancel', locale)}</a>
			<button class="btn primary lg" onclick={submit}>{t('exam.submitFull', locale)}</button>
		</div>
	{/if}
</div>
