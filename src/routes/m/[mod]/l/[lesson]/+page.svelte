<script lang="ts">
	import CardRenderer from '$lib/components/CardRenderer.svelte';
	import { markLesson } from '$lib/progress.svelte';
	import { goto } from '$app/navigation';
	import type { PageData } from './$types';
	import { page } from '$app/state';
	import { t } from '$lib/i18n/strings';

	let { data }: { data: PageData } = $props();
	let mod = $derived(data.mod);
	let lesson = $derived(data.lesson);
	let locale = $derived(page.data.locale);

	let idx = $state(0);
	let resolved = $state(false);
	let card = $derived(lesson.cards[idx]);
	let total = $derived(lesson.cards.length);
	let pct = $derived(Math.round(((idx + 1) / total) * 100));
	let requiresResolve = $derived(card.type === 'check' || card.type === 'numericPractice');

	async function next() {
		if (idx < total - 1) {
			idx += 1;
			resolved = false;
		} else {
			await markLesson(mod.id, lesson.id);
			goto(`/m/${mod.id}`);
		}
	}
	function prev() {
		if (idx > 0) {
			idx -= 1;
			resolved = false;
		}
	}
</script>

<div class="lesson-stage">
	<div class="progress-row">
		<a class="x" href="/m/{mod.id}" aria-label={t('lesson.close', locale)}>×</a>
		<div class="progress-bar">
			<div style="width: {pct}%; background: {mod.color}"></div>
		</div>
		<div class="pct">{idx + 1}/{total}</div>
	</div>
	{#key idx}
		<div class="card">
			<CardRenderer {card} {locale} onResolve={() => (resolved = true)} />
			<div class="card-foot">
				<button class="btn ghost" onclick={prev} disabled={idx === 0}>
					{t('lesson.back', locale)}
				</button>
				<div style="display:flex; gap:6px;">
					{#each lesson.cards as _, i (i)}
						<div
							style="width:8px; height:8px; border-radius:50%; background: {i <= idx
								? mod.color
								: 'var(--line)'}"
						></div>
					{/each}
				</div>
				<button class="btn primary" onclick={next} disabled={requiresResolve && !resolved}>
					{idx === total - 1 ? t('lesson.finish', locale) : t('lesson.continue', locale)}
				</button>
			</div>
		</div>
	{/key}
</div>
