import { type SvelteToastOptions, toast } from '@zerodevx/svelte-toast';

export function useToast() {
	return {
		error: (message: string, options?: SvelteToastOptions) => {
			toast.push(message, {
				theme: {
					'--toastBackground': '#ef9a9a',
					'--toastBarBackground': '#b71c1c',
					'--toastColor': '#fff',
					'--toastWidth': '23rem'
				},
				...options
			});
		},
		success: (message: string, options?: SvelteToastOptions) => {
			toast.push(message, {
				theme: {
					'--toastBackground': '#c8e6c9',
					'--toastBarBackground': '#2e7d32',
					'--toastColor': '#1b5e20',
					'--toastWidth': '23rem'
				},
				...options
			});
		},
		info: (message: string, options?: SvelteToastOptions) => {
			toast.push(message, {
				theme: {
					'--toastBackground': '#bbdefb',
					'--toastBarBackground': '#0d47a1',
					'--toastColor': '#0d47a1',
					'--toastWidth': '23rem'
				},
				...options
			});
		},
		warning: (message: string, options?: SvelteToastOptions) => {
			toast.push(message, {
				theme: {
					'--toastBackground': '#fff3e0',
					'--toastBarBackground': '#e65100',
					'--toastColor': '#bf360c',
					'--toastWidth': '23rem'
				},
				...options
			});
		},
		push: (message: string, options?: SvelteToastOptions) => {
			toast.push(message, {
				theme: {
					'--toastBackground': '#f0f0f0',
					'--toastBarBackground': '#757575',
					'--toastColor': '#212121',
					'--toastWidth': '23rem'
				},
				...options
			});
		}
	};
}
