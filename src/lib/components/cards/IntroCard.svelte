<script lang="ts">
	import type { IntroCard } from '$lib/data/types';
	import { tx, type Locale } from '$lib/i18n/locale';
	import Bidi from '../Bidi.svelte';
	let { card, locale }: { card: IntroCard; locale: Locale } = $props();
</script>

<div>
	{#if card.emoji}<div class="emoji-big">{card.emoji}</div>{/if}
	<h2><Bidi text={tx(card.title, locale)} /></h2>
	{#if card.body}<p><Bidi text={tx(card.body, locale)} /></p>{/if}
	{#if card.tags}
		<div class="tag-row">
			{#each card.tags as tag, i (i)}
				<span class="tag"><Bidi text={tx(tag, locale)} /></span>
			{/each}
		</div>
	{/if}
</div>
