<script lang="ts">
	import type { InteractiveCard } from '$lib/data/types';
	import { tx, type Locale } from '$lib/i18n/locale';
	import { t } from '$lib/i18n/strings';
	import Bidi from '../Bidi.svelte';
	import TVMCalculator from '$lib/widgets/TVMCalculator.svelte';
	import NormalDistViz from '$lib/widgets/NormalDistViz.svelte';
	import SupplyDemand from '$lib/widgets/SupplyDemand.svelte';
	import RateCutTransmission from '$lib/widgets/RateCutTransmission.svelte';
	import StatementAnatomy from '$lib/widgets/StatementAnatomy.svelte';
	import EthicsScenario from '$lib/widgets/EthicsScenario.svelte';
	import BondPricer from '$lib/widgets/BondPricer.svelte';
	import OptionPayoff from '$lib/widgets/OptionPayoff.svelte';
	import EfficientFrontier from '$lib/widgets/EfficientFrontier.svelte';
	import AllocationBuilder from '$lib/widgets/AllocationBuilder.svelte';
	import CompoundVsSimple from '$lib/widgets/CompoundVsSimple.svelte';
	import AmortizationViewer from '$lib/widgets/AmortizationViewer.svelte';
	import NPVExplorer from '$lib/widgets/NPVExplorer.svelte';
	import InflationCalc from '$lib/widgets/InflationCalc.svelte';

	let { card, locale }: { card: InteractiveCard; locale: Locale } = $props();

	const widgets: Record<string, any> = {
		TVMCalculator,
		NormalDistViz,
		SupplyDemand,
		RateCutTransmission,
		StatementAnatomy,
		EthicsScenario,
		BondPricer,
		OptionPayoff,
		EfficientFrontier,
		AllocationBuilder,
		CompoundVsSimple,
		AmortizationViewer,
		NPVExplorer,
		InflationCalc
	};
	const W = $derived(widgets[card.widget]);
</script>

<div>
	<div class="eyebrow">{t('lesson.interactive', locale)}</div>
	{#if card.title}<h2><Bidi text={tx(card.title, locale)} /></h2>{/if}
	{#if W}
		<W />
	{:else}
		<div class="callout warn">
			<div class="t">{t('lesson.widgetMissing', locale)}</div>
			<p>{card.widget}</p>
		</div>
	{/if}
</div>
