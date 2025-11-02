<script lang="ts">
	import { clickAway } from '$lib/actions';
	import { autoUpdate, computePosition, flip, offset } from '@floating-ui/dom';
	import type { Snippet } from 'svelte';

	type Props = {
		visible?: boolean;
		anchor: HTMLElement | string;
		children: Snippet;
		class?: string;
		onClose?: () => void;
	};

	let { visible = $bindable(), anchor, children, class: className = '', onClose }: Props = $props();

	let floating = $state<HTMLElement | undefined>(undefined);
	let cleanup: (() => void) | undefined;

	const updatePosition = async () => {
		if (!floating) return;

		const anchorEl = typeof anchor === 'string' ? document.getElementById(anchor) : anchor;
		if (!anchorEl) return;

		const { x, y } = await computePosition(anchorEl, floating, {
			placement: 'bottom-start',
			middleware: [offset(5), flip()]
		});

		floating.style.left = `${x}px`;
		floating.style.top = `${y}px`;
	};

	$effect(() => {
		if (visible && floating) {
			updatePosition();
			const anchorEl = typeof anchor === 'string' ? document.getElementById(anchor) : anchor;
			if (anchorEl) {
				cleanup = autoUpdate(anchorEl, floating, updatePosition);
			}
		}
		if (!visible) {
			onClose?.();
		}

		return () => cleanup?.();
	});
</script>

{#if visible}
	<div bind:this={floating} class={['fixed z-50', className]} use:clickAway={() => (visible = false)}>
		{@render children()}
	</div>
{/if}
