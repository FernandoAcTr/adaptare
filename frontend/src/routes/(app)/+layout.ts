import { clientStorage } from '$lib/utils';
import { redirect } from '@sveltejs/kit';
import type { LayoutLoad } from './$types';

export const ssr = false;

export const load: LayoutLoad = async () => {
	const storedUser = clientStorage.getItem('user');
	if (!storedUser) {
		return redirect(302, '/login');
	}
};
