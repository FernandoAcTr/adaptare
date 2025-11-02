<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLInputAttributes } from 'svelte/elements';

	type Props = HTMLInputAttributes & {
		error?: string;
		icon?: string;
		label?: string | Snippet;
	};
	let { error, icon, label, value = $bindable(), ...props }: Props = $props();
</script>

<div>
	<label class="flex flex-col">
		{#if typeof label === 'string'}
			<p class="pb-2 text-sm leading-normal font-medium text-white">
				{label}
			</p>
		{:else if label}
			{@render label()}
		{/if}

		<div class="flex w-full flex-1 items-stretch rounded-lg">
			<input
				class="form-input flex h-12 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg rounded-r-none border border-r-0 border-slate-700 bg-slate-800/50 p-3 pr-2 text-base leading-normal font-normal text-white placeholder:text-slate-400 focus:ring-2 focus:ring-primary/80 focus:outline-0 focus:ring-inset"
				bind:value
				{...props}
			/>
			{#if icon}
				<div
					class="flex items-center justify-center rounded-r-lg border border-l-0 border-slate-700 bg-slate-800/50 px-3 text-slate-400"
				>
					<span class="material-symbols-outlined" style="font-size: 20px">
						{icon}
					</span>
				</div>
			{/if}
		</div>
		{#if error}
			<p class="mt-2 text-sm text-red-500">{error}</p>
		{/if}
	</label>
</div>
