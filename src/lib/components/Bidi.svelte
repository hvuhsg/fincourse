<script lang="ts">
	import { bidiHTML } from '$lib/i18n/bidi';
	let { text }: { text: string | undefined | null } = $props();
</script>

{@html bidiHTML(text)}
