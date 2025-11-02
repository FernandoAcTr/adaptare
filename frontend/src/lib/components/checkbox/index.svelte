<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLInputAttributes } from 'svelte/elements';

	type Props = HTMLInputAttributes & {
		error?: string;
		icon?: string;
		label?: string | Snippet;
	};
	let {
		error,
		icon,
		label,
		value = $bindable(),
		type,
		id = `checkbox-${Math.random().toString(36).substring(2, 9)}`,
		checked = $bindable(),
		...props
	}: Props = $props();
</script>

<div class="flex items-center">
	<input
		class="h-4 w-4 rounded border-slate-600 bg-slate-700 text-primary focus:ring-primary focus:ring-offset-background-dark"
		type="checkbox"
		bind:checked
		{id}
		{...props}
	/>
	{#if typeof label === 'string'}
		<label class="ml-2 block text-sm text-slate-300" for={id}>
			{label}
		</label>
	{:else if label}
		{@render label()}
	{/if}
</div>
