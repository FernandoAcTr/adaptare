<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = {
		children: Snippet;
		visible?: boolean;
		class?: string;
		draggable?: boolean;
		onClose?: () => void;
		closeOnBackdrop?: boolean;
		title?: string;
	};
	let {
		children,
		visible = $bindable(),
		class: className,
		draggable = true,
		onClose,
		closeOnBackdrop = false,
		title
	}: Props = $props();

	let dialogEl = $state<HTMLDivElement | null>(null);

	let isDragging = false;
	let startX = 0;
	let startY = 0;
	let currentX = 0;
	let currentY = 0;
	let animationFrameId: number;

	function handleMouseDown(e: MouseEvent) {
		if (!draggable || !dialogEl) return;

		// Avoid dragging if the click is on an input or textarea
		const target = e.target as HTMLElement;
		const tag = target.tagName.toLowerCase();
		if (tag === 'input' || tag === 'textarea' || tag === 'select' || target.isContentEditable) {
			return;
		}

		isDragging = true;
		startX = e.clientX - currentX;
		startY = e.clientY - currentY;

		document.addEventListener('mousemove', handleMouseMove);
		document.addEventListener('mouseup', handleMouseUp);
	}

	function handleMouseMove(e: MouseEvent) {
		if (!isDragging) return;

		currentX = e.clientX - startX;
		currentY = e.clientY - startY;

		cancelAnimationFrame(animationFrameId);
		animationFrameId = requestAnimationFrame(() => {
			if (dialogEl) {
				dialogEl.style.transform = `translate(${currentX}px, ${currentY}px)`;
			}
		});
	}

	function handleMouseUp() {
		isDragging = false;
		document.removeEventListener('mousemove', handleMouseMove);
		document.removeEventListener('mouseup', handleMouseUp);
	}

	$effect(() => {
		if (!visible && dialogEl) {
			currentX = 0;
			currentY = 0;
			dialogEl.style.transform = '';
		}
	});
</script>

{#if visible}
	<!-- svelte-ignore a11y_click_events_have_key_events -->
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<div
		class="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
		onclick={() => {
			if (!closeOnBackdrop) return;
			onClose?.();
			visible = false;
		}}
	>
		<div
			bind:this={dialogEl}
			class={['animate-fadeIn mx-4 rounded-2xl bg-white p-6 text-gray-800 shadow-2xl', className]}
			onclick={(e) => e.stopPropagation()}
			onmousedown={handleMouseDown}
		>
			<div class="flex justify-between">
				{#if title}
					<h2 class="flex items-center p-5 pt-0 pb-0 text-xl font-semibold">{title}</h2>
				{:else}
					<div class="p-5 pt-0 pb-0"></div>
				{/if}

				<button
					type="button"
					class="flex items-center justify-center text-gray-500"
					aria-label={'Cerrar diálogo'}
					onclick={() => {
						onClose?.();
						visible = false;
					}}
				>
					<i class="fa fa-times"></i>
				</button>
			</div>

			{@render children()}
		</div>
	</div>
{/if}

<style>
	@keyframes fadeIn {
		from {
			transform: scale(0.8);
		}
		to {
			transform: scale(1);
		}
	}
	.animate-fadeIn {
		animation: fadeIn 0.2s ease-out;
	}
</style>
