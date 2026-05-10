<script lang="ts">
	import type { Module } from '$lib/data/types';
	import { tx, type Locale } from '$lib/i18n/locale';
	import { t } from '$lib/i18n/strings';
	import Bidi from './Bidi.svelte';

	let { module: mod, locale, onExit }: { module: Module; locale: Locale; onExit: () => void } =
		$props();
	let cards = $derived(mod.flashcards);
	let idx = $state(0);
	let flipped = $state(false);
	let c = $derived(cards[idx]);
</script>

{#if cards.length === 0}
	<p>{t('flash.empty', locale)}</p>
{:else}
	<div>
		<div style="margin-bottom:20px">
			<div class="eyebrow">{t('flash.eyebrow', locale)}</div>
			<h1 style="font-family:var(--font-display); font-size:32px; margin:4px 0 6px;">
				<Bidi text={tx(mod.title, locale)} />
			</h1>
			<p class="muted" style="margin:0">{t('flash.intro', locale)}</p>
		</div>
		<div class="flash-deck">
			<button
				type="button"
				class="flash {flipped ? 'flipped' : ''}"
				onclick={() => (flipped = !flipped)}
				style="width:100%; border:1px solid var(--line); background:var(--paper);"
			>
				<div class="face front">
					<div class="front-text"><Bidi text={tx(c.front, locale)} /></div>
				</div>
				<div class="face back">
					<div class="back-text"><Bidi text={tx(c.back, locale)} /></div>
				</div>
			</button>
		</div>
		<div class="flash-controls">
			<button
				class="btn ghost"
				onclick={() => {
					idx = (idx - 1 + cards.length) % cards.length;
					flipped = false;
				}}
			>
				{t('flash.prev', locale)}
			</button>
			<span class="count">{idx + 1} / {cards.length}</span>
			<button
				class="btn primary"
				onclick={() => {
					idx = (idx + 1) % cards.length;
					flipped = false;
				}}
			>
				{t('flash.next', locale)}
			</button>
		</div>
		<div style="margin-top:18px; text-align:center;">
			<button class="btn ghost sm" onclick={onExit}>{t('quiz.backToModule', locale)}</button>
		</div>
	</div>
{/if}
