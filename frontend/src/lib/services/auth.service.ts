import type { User } from '$lib/model/user';
import { clientStorage } from '$lib/utils';
import { clientHttp } from '$lib/utils/http';

type LoginResponse = {
	user: User;
	token: string;
	refreshToken: string;
};
export class AuthService {
	async login(username: string, password: string, rememberMe: boolean): Promise<LoginResponse> {
		const data = await clientHttp.postJson<LoginResponse>('/auth/login', { username, password });
		if (rememberMe) {
			clientStorage.setItem('keep_session', 'true');
		}
		clientStorage.setItem('auth_token', data.token);
		clientStorage.setItem('refresh_token', data.refreshToken);
		clientStorage.setItem('user', JSON.stringify(data.user));
		return data;
	}
}

export const authService = new AuthService();
