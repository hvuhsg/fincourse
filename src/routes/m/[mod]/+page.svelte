<script lang="ts">
	import { isLessonComplete, moduleProgress } from '$lib/progress.svelte';
	import Quiz from '$lib/components/Quiz.svelte';
	import Flashcards from '$lib/components/Flashcards.svelte';
	import type { PageData } from './$types';
	import { page } from '$app/state';
	import { t } from '$lib/i18n/strings';
	import { tx } from '$lib/i18n/locale';
	import Bidi from '$lib/components/Bidi.svelte';

	let { data }: { data: PageData } = $props();
	let mod = $derived(data.mod);
	let snap = $derived(page.data.snapshot);
	let locale = $derived(page.data.locale);
	let p = $derived(moduleProgress(snap, mod));
	let tab = $state<'lessons' | 'flash' | 'quiz'>('lessons');
</script>

<div class="mod-page">
	<div class="head">
		<div>
			<div class="examLabel">
				<Bidi
					text={t('mod.label', locale, { short: mod.short, exam: tx(mod.examLabel, locale) })}
				/>
			</div>
			<h1 style="color: {mod.color}"><Bidi text={tx(mod.title, locale)} /></h1>
			<p class="desc"><Bidi text={tx(mod.description, locale)} /></p>
		</div>
		<div class="prog-card" style="max-width:300px; margin-left:auto;">
			<h3>{t('mod.progress', locale)}</h3>
			<div class="pcts">
				<div class="big" style="color: {mod.color}">{p.pct}%</div>
			</div>
			<div class="progress-bar">
				<div style="width: {p.pct}%; background: {mod.color}"></div>
			</div>
			<div style="font-size:13px; color:var(--ink-3); margin-top:10px;">
				{t('mod.progressDetail', locale, {
					done: p.lessonsDone,
					total: p.lessonCount,
					score: p.quiz ? `${p.quiz.score}/${p.quiz.total}` : t('mod.quizNotTaken', locale)
				})}
			</div>
		</div>
	</div>

	<div class="section-tabs">
		<button class="tab {tab === 'lessons' ? 'active' : ''}" onclick={() => (tab = 'lessons')}>
			{t('mod.tab.lessons', locale)}
		</button>
		<button class="tab {tab === 'flash' ? 'active' : ''}" onclick={() => (tab = 'flash')}>
			{t('mod.tab.flashcards', locale)}
		</button>
		<button class="tab {tab === 'quiz' ? 'active' : ''}" onclick={() => (tab = 'quiz')}>
			{t('mod.tab.quiz', locale)}
		</button>
	</div>

	{#if tab === 'lessons'}
		<div class="lesson-list">
			{#each mod.lessons as l, i (l.id)}
				{@const done = isLessonComplete(snap, mod.id, l.id)}
				<a class="lesson-row {done ? 'done' : ''}" href="/m/{mod.id}/l/{l.id}">
					<div class="step">{done ? '✓' : i + 1}</div>
					<div>
						<div class="title"><Bidi text={tx(l.title, locale)} /></div>
						<div class="sub">
							{t('mod.lessonMeta', locale, { cards: l.cards.length, min: l.duration })}
						</div>
					</div>
					<div class="btn ghost sm">
						{done ? t('mod.lessonReview', locale) : t('mod.lessonStart', locale)}
					</div>
				</a>
			{/each}
		</div>
	{:else if tab === 'flash'}
		<Flashcards module={mod} {locale} onExit={() => (tab = 'lessons')} />
	{:else if tab === 'quiz'}
		<Quiz module={mod} {locale} onExit={() => (tab = 'lessons')} />
	{/if}

	<div style="margin-top:24px">
		<a class="btn ghost" href="/">{t('mod.backToDash', locale)}</a>
	</div>
</div>
