import { clientStorage } from '$lib/utils';
import { redirect } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const ssr = false;

export const load: PageLoad = async ({ parent }) => {
	await parent();
	const isAuthenticated = clientStorage.getItem('auth_token') !== null;
	if (isAuthenticated) {
		return redirect(302, '/dashboard');
	}
};
