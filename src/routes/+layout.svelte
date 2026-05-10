<script lang="ts">
	import '../app.css';
	import Topbar from '$lib/components/Topbar.svelte';
	import type { LayoutData } from './$types';
	import { page } from '$app/state';
	import { findModule } from '$lib/data';
	import { t } from '$lib/i18n/strings';
	import { tx } from '$lib/i18n/locale';

	let { data, children }: { data: LayoutData; children: any } = $props();

	let crumbs = $derived.by(() => {
		const segs = page.url.pathname.split('/').filter(Boolean);
		const out: { label: string; href?: string }[] = [];
		const dashLabel = t('nav.dashboard', data.locale);
		if (segs.length === 0) {
			out.push({ label: dashLabel });
			return out;
		}
		out.push({ label: dashLabel, href: '/' });
		if (segs[0] === 'm' && segs[1]) {
			const mod = findModule(segs[1]);
			const modLabel = mod ? tx(mod.title, data.locale) : 'Module';
			if (segs[2] === 'l' && segs[3]) {
				out.push({ label: modLabel, href: `/m/${segs[1]}` });
				const lesson = mod?.lessons.find((l) => l.id === segs[3]);
				out.push({ label: lesson ? tx(lesson.title, data.locale) : 'Lesson' });
			} else {
				out.push({ label: modLabel });
			}
		} else if (segs[0] === 'exam') {
			out.push({ label: t('exam.eyebrow', data.locale) });
		}
		return out;
	});
</script>

<div class="app">
	<Topbar streak={data.snapshot.streak.days} {crumbs} locale={data.locale} />
	{@render children()}
</div>
