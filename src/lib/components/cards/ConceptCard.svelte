<script lang="ts">
	import type { ConceptCard } from '$lib/data/types';
	import { tx, type Locale } from '$lib/i18n/locale';
	import Bidi from '../Bidi.svelte';
	let { card, locale }: { card: ConceptCard; locale: Locale } = $props();
</script>

<div>
	{#if card.eyebrow}<div class="eyebrow"><Bidi text={tx(card.eyebrow, locale)} /></div>{/if}
	{#if card.title}<h2><Bidi text={tx(card.title, locale)} /></h2>{/if}
	{#if card.body}<p><Bidi text={tx(card.body, locale)} /></p>{/if}
	{#if card.formula}<div class="formula" dir="ltr"><Bidi text={tx(card.formula, locale)} /></div>{/if}
	{#if card.bullets}
		<ul class="bullets">
			{#each card.bullets as b, i (i)}<li><Bidi text={tx(b, locale)} /></li>{/each}
		</ul>
	{/if}
	{#if card.callout}
		<div class="callout">
			<div class="t"><Bidi text={tx(card.callout.title, locale)} /></div>
			<p><Bidi text={tx(card.callout.body, locale)} /></p>
		</div>
	{/if}
	{#if card.gold}
		<div class="callout gold">
			<div class="t"><Bidi text={tx(card.gold.title, locale)} /></div>
			<p><Bidi text={tx(card.gold.body, locale)} /></p>
		</div>
	{/if}
	{#if card.warn}
		<div class="callout warn">
			<div class="t">⚠ <Bidi text={tx(card.warn.title, locale)} /></div>
			<p><Bidi text={tx(card.warn.body, locale)} /></p>
		</div>
	{/if}
</div>
