<script lang="ts">
	import { SvelteToast } from '@zerodevx/svelte-toast';

	let { children } = $props();
</script>

{@render children?.()}

<SvelteToast
	options={{
		duration: 3000
	}}
/>
