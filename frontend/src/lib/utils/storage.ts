import { browser } from '$app/environment';

export const clientStorage = {
	setItem(key: string, value: string): void {
		if (browser) {
			localStorage.setItem(key, value);
		}
	},

	getItem(key: string): string | null {
		if (browser) {
			return localStorage.getItem(key);
		}

		return null;
	},

	removeItem(key: string): void {
		if (browser) {
			localStorage.removeItem(key);
		}
	},

	clear(): void {
		if (browser) {
			localStorage.clear();
			sessionStorage.clear();
		}
	}
};

export const clientSessionStorage = {
	setItem(key: string, value: string): void {
		if (browser) {
			sessionStorage.setItem(key, value);
		}
	},

	getItem(key: string): string | null {
		if (browser) {
			return sessionStorage.getItem(key);
		}

		return null;
	},

	removeItem(key: string): void {
		if (browser) {
			sessionStorage.removeItem(key);
		}
	},

	clear(): void {
		if (browser) {
			sessionStorage.clear();
			localStorage.clear();
		}
	}
};
