<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLImgAttributes } from 'svelte/elements';

	type Props = HTMLImgAttributes & {
		placeholder?: Snippet;
	};
	let { class: className, placeholder, onload, onerror, ...props }: Props = $props();

	let loading = $state(true);
	let error = $state(false);

	type EventType = Event & {
		currentTarget: EventTarget & Element;
	};
	function onLoad(e: EventType) {
		loading = false;
		onload?.(e);
	}
	function onError(e: EventType) {
		loading = false;
		error = true;
		onerror?.(e);
	}
</script>

<div>
	{#if !error}
		<img
			{...props}
			onload={onLoad}
			onerror={onError}
			style={loading ? 'opacity:0;position:absolute;' : 'opacity:1;position:static;'}
			class={className}
		/>
	{/if}
	{#if loading && !error}
		{@render placeholder?.()}
	{/if}
	{#if error}
		<div class={['flex items-center justify-center rounded bg-red-100 text-red-800', className]}>
			<i class="fa-solid fa-image"></i>
		</div>
	{/if}
</div>
