<script lang="ts">
	import { MODULES } from '$lib/data';
	import { moduleProgress, totalProgress } from '$lib/progress.svelte';
	import { page } from '$app/state';
	import { t } from '$lib/i18n/strings';
	import { tx } from '$lib/i18n/locale';
	import Bidi from '$lib/components/Bidi.svelte';

	let snap = $derived(page.data.snapshot);
	let locale = $derived(page.data.locale);
	let total = $derived(totalProgress(snap, MODULES));
	let examBest = $derived(snap.exam.best);
	let titleParts = $derived.by(() => {
		const tpl = t('dash.title.line1', locale);
		const he = t('dash.title.he', locale);
		const idx = tpl.indexOf('{hebrew}');
		return {
			before: tpl.slice(0, idx),
			he,
			after: tpl.slice(idx + '{hebrew}'.length)
		};
	});
</script>

<div class="dash">
	<div class="hero">
		<div>
			<div
				style="font-family:var(--font-display); color:var(--ink-3); letter-spacing:.12em; text-transform:uppercase; font-size:13px; font-weight:700; margin-bottom:8px;"
			>
				{t('dash.eyebrow', locale)}
			</div>
			<h1>
				{titleParts.before}<span class="he">{titleParts.he}</span>{titleParts.after}<br />
				{t('dash.title.line2', locale)}
			</h1>
			<p class="sub">{t('dash.sub', locale)}</p>
		</div>
		<div class="prog-card">
			<h3>{t('dash.progress', locale)}</h3>
			<div class="pcts">
				<div class="big">{total.pct}%</div>
				<div class="small">
					{t('dash.progress.items', locale, { done: total.done, total: total.total })}
				</div>
			</div>
			<div class="progress-bar"><div style="width: {total.pct}%"></div></div>
			{#if examBest}
				<div style="font-size:13px; color:var(--ink-3); margin-top:14px;">
					{t('dash.bestExam', locale)}
					<b style="color:var(--ink)"
						>{examBest.score}/{examBest.total} ({Math.round(
							(examBest.score / examBest.total) * 100
						)}%)</b
					>
				</div>
			{/if}
		</div>
	</div>

	<div class="mod-grid">
		{#each MODULES as m (m.id)}
			{@const p = moduleProgress(snap, m)}
			<a
				class="mod-card"
				href="/m/{m.id}"
				style="border-color: {p.pct === 100 ? m.color : 'var(--line)'}; color: inherit; text-decoration: none;"
			>
				<div class="stripe" style="background: {m.color}"></div>
				<div class="num" style="color: {m.color}">{m.short}</div>
				<div class="pill"><Bidi text={tx(m.examLabel, locale)} /></div>
				<h2><Bidi text={tx(m.title, locale)} /></h2>
				<p><Bidi text={tx(m.description, locale)} /></p>
				<div class="meta">
					<span>{t('dash.modCard.lessons', locale, { n: m.lessons.length })}</span>
					<span>·</span>
					<span>{t('dash.modCard.flashcards', locale, { n: m.flashcards.length })}</span>
					<span>·</span>
					<span>{t('dash.modCard.hours', locale, { n: m.hours })}</span>
				</div>
				<div class="progress-bar">
					<div style="width: {p.pct}%; background: {m.color}"></div>
				</div>
				<div style="margin-top:8px; font-size:12px; color:var(--ink-3)">
					{t('dash.modCard.done', locale, { done: p.itemsDone, total: p.itemsTotal, pct: p.pct })}
				</div>
			</a>
		{/each}
	</div>

	<div class="exam-card">
		<div>
			<div class="eyebrow" style="color:#cdc7b1">{t('dash.exam.eyebrow', locale)}</div>
			<h2>{t('dash.exam.title', locale)}</h2>
			<p>{t('dash.exam.body', locale)}</p>
		</div>
		<a class="btn primary lg" href="/exam">{t('dash.exam.cta', locale)}</a>
	</div>
</div>
