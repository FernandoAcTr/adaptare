<script lang="ts">
	import { useDebounce } from '$lib/hooks/useDebounce';
	import type { Snippet } from 'svelte';
	import type { HTMLInputTypeAttribute } from 'svelte/elements';
	import { Floating } from '..';

	type Props = {
		value?: string | number;
		type?: HTMLInputTypeAttribute;
		placeholder?: string;
		class?: string;
		error?: string;
		inputClass?: string;
		disabled?: boolean;
		readonly?: boolean;
		icon?: Snippet;
		id?: string;
		required?: boolean;
		suggestions: string[];
		onSearch?: (query: string) => void;
		onSelect?: (suggestion: string) => void;
	};
	let {
		value = $bindable(),
		type,
		class: className,
		disabled,
		error,
		inputClass,
		placeholder,
		readonly,
		icon,
		id = `autocomplete-${Math.random().toString(36).substring(2, 15)}`,
		required,
		onSearch,
		suggestions,
		onSelect
	}: Props = $props();

	let showSuggestions = $state(false);

	const debounced = useDebounce(handleSearch, 300);

	const filteredSuggestions = $derived(() => {
		if (!suggestions || !value) return [];
		const lowerValue = String(value).toLowerCase();
		return suggestions.filter((s) => s.toLowerCase().includes(lowerValue));
	});

	function handleSearch() {
		showSuggestions = true;
		onSearch?.(String(value));
	}

	function handleSelect(suggestion: string) {
		value = suggestion;
		showSuggestions = false;
		onSelect?.(suggestion);
	}
</script>

<!-- svelte-ignore a11y_autofocus -->
<div class={`relative ${className}`}>
	<input
		{id}
		{readonly}
		{type}
		bind:value
		{placeholder}
		class={`focus-visible:outline-secondary-200 w-full rounded-full border border-gray-300 bg-white/10 px-5 py-2 ring-0 outline-1 outline-none disabled:bg-gray-300/80 disabled:opacity-80 ${
			error ? 'invalid border! border-red-500' : ''
		} ${inputClass}`}
		{disabled}
		{required}
		onkeyup={debounced}
	/>
	{#if filteredSuggestions().length > 0}
		<Floating anchor={id} bind:visible={showSuggestions} class="w-full max-w-xs">
			<ul class="w-full rounded-lg border border-gray-200 bg-gray-100">
				{#each filteredSuggestions() as suggestion}
					<!-- svelte-ignore a11y_click_events_have_key_events -->
					<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
					<li
						class="cursor-pointer rounded-lg px-4 py-2 select-none hover:bg-gray-100"
						onclick={() => handleSelect(suggestion)}
					>
						{suggestion}
					</li>
				{/each}
			</ul>
		</Floating>
	{/if}

	{#if icon}
		<div class="absolute top-1/2 right-5 -translate-y-1/2">
			{@render icon()}
		</div>
	{/if}
	{#if error}
		<p class="absolute ml-2 text-right text-xs text-red-500">{error}</p>
	{/if}
</div>
