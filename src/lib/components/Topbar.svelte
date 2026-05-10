<script lang="ts">
	import type { Locale } from '$lib/i18n/locale';
	import { t } from '$lib/i18n/strings';
	import { invalidateAll, goto } from '$app/navigation';
	import { page } from '$app/state';

	let {
		crumbs,
		streak,
		locale
	}: {
		crumbs: { label: string; href?: string }[];
		streak: number;
		locale: Locale;
	} = $props();

	let other: Locale = $derived(locale === 'he' ? 'en' : 'he');

	async function toggle() {
		try {
			await fetch('/api/locale', {
				method: 'POST',
				headers: { 'content-type': 'application/json' },
				body: JSON.stringify({ locale: other })
			});
			await invalidateAll();
			// Reload the document so the SSR'd <html dir/lang> attributes pick up the new locale.
			location.reload();
		} catch {
			// Fallback: hard navigate via the GET endpoint with redirect-back.
			const back = page.url.pathname + page.url.search;
			goto(`/api/locale?to=${other}&back=${encodeURIComponent(back)}`);
		}
	}
</script>

<div class="topbar">
	<a class="logo" href="/">
		<div class="mark">י</div>
		<span>{t('app.title', locale)}</span>
	</a>
	<div class="crumbs">
		{#each crumbs as c, i (i)}
			{#if i > 0}<span class="sep">/</span>{/if}
			{#if c.href}<a href={c.href}>{c.label}</a>{:else}<span>{c.label}</span>{/if}
		{/each}
	</div>
	<button
		type="button"
		class="btn ghost sm lang-toggle"
		onclick={toggle}
		aria-label={t('lang.toggleAria', locale)}
	>
		{t('lang.toggle', locale)}
	</button>
	{#if streak > 0}
		<div class="streak">
			{t('nav.streak', locale, { n: streak })}
		</div>
	{/if}
</div>
