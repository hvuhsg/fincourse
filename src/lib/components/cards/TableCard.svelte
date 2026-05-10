<script lang="ts">
	import type { TableCard } from '$lib/data/types';
	import { tx, type Locale } from '$lib/i18n/locale';
	import Bidi from '../Bidi.svelte';
	let { card, locale }: { card: TableCard; locale: Locale } = $props();
</script>

<div>
	{#if card.title}<h2><Bidi text={tx(card.title, locale)} /></h2>{/if}
	<table class="tbl">
		<thead>
			<tr>
				{#each card.headers as h, i (i)}<th><Bidi text={tx(h, locale)} /></th>{/each}
			</tr>
		</thead>
		<tbody>
			{#each card.rows as r, ri (ri)}
				<tr>
					{#each r as c, ci (ci)}<td><Bidi text={tx(c, locale)} /></td>{/each}
				</tr>
			{/each}
		</tbody>
	</table>
	{#if card.note}<div class="tbl note"><Bidi text={tx(card.note, locale)} /></div>{/if}
</div>
