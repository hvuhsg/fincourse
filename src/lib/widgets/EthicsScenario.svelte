<script lang="ts">
	type QNode = { q: string; y: string; n: string; v?: undefined; tone?: undefined };
	type VNode = { v: string; tone: 'red' | 'green'; q?: undefined; y?: undefined; n?: undefined };
	type Node = QNode | VNode;
	const tree: Record<string, Node> = {
		start: {
			q: 'Is the information about a public company that traders would consider important?',
			y: 'mat',
			n: 'safe-trade'
		},
		mat: {
			q: 'Is the information NOT yet publicly disclosed?',
			y: 'mnpi',
			n: 'safe-public'
		},
		mnpi: {
			v: 'STOP — This is Material Non-Public Information.\n\nDo NOT trade, do NOT advise clients to trade, do NOT pass it on (tipping is also illegal). Document the conversation. Wait until the information is public.',
			tone: 'red'
		},
		'safe-trade': {
			v: 'OK — Not material. Normal investment process applies. Still apply suitability and KYC.',
			tone: 'green'
		},
		'safe-public': {
			v: 'OK — The information is already public. You can analyze and act, but use your standard research process and apply suitability rules.',
			tone: 'green'
		}
	};
	let path = $state<string[]>([]);
	let node = $derived(tree[path[path.length - 1] || 'start']);
</script>

<div class="widget">
	<div style="font-size:13px; color:var(--ink-3); margin-bottom:8px;">
		Decision tree: a friend tells you a tip about Company X.
	</div>
	{#if node.q}
		<div
			style="font-family:var(--font-display); font-size:20px; margin-bottom:14px; line-height:1.3;"
		>
			{node.q}
		</div>
		<div style="display:flex; gap:10px;">
			<button class="btn green" onclick={() => (path = [...path, node.y!])}>Yes</button>
			<button class="btn ghost" onclick={() => (path = [...path, node.n!])}>No</button>
		</div>
	{:else if node.v}
		<div
			class="callout {node.tone === 'red' ? 'warn' : ''}"
			style={node.tone === 'green'
				? 'background:var(--green-soft); border-left-color:var(--green)'
				: ''}
		>
			<div class="t">{node.tone === 'red' ? '🚫 Insider Trading Risk' : '✅ Cleared'}</div>
			<p style="white-space:pre-line">{node.v}</p>
		</div>
		<button class="btn ghost sm" onclick={() => (path = [])} style="margin-top:8px">↺ Restart</button>
	{/if}
</div>
