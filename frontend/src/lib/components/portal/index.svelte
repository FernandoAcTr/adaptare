<script lang="ts">
	import { transport } from '$lib/actions';
	import type { Snippet } from 'svelte';

	type Props = {
		target: string;
		children: Snippet;
	};
	let { target, children }: Props = $props();
</script>

<div use:transport={target}>
	{@render children()}
</div>
