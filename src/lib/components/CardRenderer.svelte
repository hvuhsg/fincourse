<script lang="ts">
	import type { LessonCard } from '$lib/data/types';
	import type { Locale } from '$lib/i18n/locale';
	import IntroCard from './cards/IntroCard.svelte';
	import ConceptCard from './cards/ConceptCard.svelte';
	import TableCard from './cards/TableCard.svelte';
	import ExampleCard from './cards/ExampleCard.svelte';
	import NumericPracticeCard from './cards/NumericPracticeCard.svelte';
	import CheckCard from './cards/CheckCard.svelte';
	import InteractiveCard from './cards/InteractiveCard.svelte';
	import FormulaCard from './cards/FormulaCard.svelte';

	let {
		card,
		locale,
		onResolve
	}: {
		card: LessonCard;
		locale: Locale;
		onResolve?: (ok: boolean) => void;
	} = $props();
</script>

{#if card.type === 'intro'}
	<IntroCard {card} {locale} />
{:else if card.type === 'concept'}
	<ConceptCard {card} {locale} />
{:else if card.type === 'table'}
	<TableCard {card} {locale} />
{:else if card.type === 'example'}
	<ExampleCard {card} {locale} />
{:else if card.type === 'numericPractice'}
	<NumericPracticeCard {card} {locale} {onResolve} />
{:else if card.type === 'check'}
	<CheckCard {card} {locale} {onResolve} />
{:else if card.type === 'interactive'}
	<InteractiveCard {card} {locale} />
{:else if card.type === 'formula'}
	<FormulaCard {card} {locale} />
{/if}
