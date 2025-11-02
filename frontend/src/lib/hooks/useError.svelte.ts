import { type SvelteToastOptions } from '@zerodevx/svelte-toast';
import { useToast } from './useToast.svelte';

export function useError() {
	const t = useToast();
	return {
		show: (message: string, options?: SvelteToastOptions) => {
			t.error(message, options);
		},
		httpError: (err: string | Error, options?: SvelteToastOptions) => {
			const message = err instanceof Error ? err.message : err;
			t.error(message, options);
		}
	};
}
