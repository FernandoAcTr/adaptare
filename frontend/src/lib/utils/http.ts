import { clientStorage } from './storage';

/* eslint-disable @typescript-eslint/no-explicit-any */
type HttpConfig = RequestInit & { url: string };
type HttpConfigWithoutMethod = Omit<HttpConfig, 'method' | 'url'>;
type HttpResponse = {
	response: Response;
	config: HttpConfig;
};
type FetchFunction = typeof fetch;

type Interceptors = {
	request: (config: HttpConfig) => HttpConfig;
	response: {
		success?: (response: HttpResponse) => HttpResponse;
		error?: (response: HttpResponse, fetch: FetchFunction) => HttpResponse | Promise<HttpResponse>;
	};
};
type FailedRequest = {
	resolve: (token: string) => void;
	reject: (error: any) => void;
};

class HttpError extends Error {
	constructor(
		public readonly status: number,
		public readonly response: Response,
		public readonly config: HttpConfig
	) {
		super(`HTTP Error: ${status}`);
	}
}

class HTTP {
	private baseUrl: string;
	private _interceptors: Partial<Interceptors> = {};
	private internalFetch = fetch;

	private constructor(baseUrl: string) {
		this.baseUrl = baseUrl;
	}

	static create({ baseUrl }: { baseUrl?: string } = {}) {
		return new HTTP(baseUrl || '');
	}

	public get interceptors() {
		return this._interceptors;
	}

	public set fetch(customFetch: FetchFunction) {
		this.internalFetch = customFetch;
	}

	private buildUrl(url: string) {
		const base = this.baseUrl.endsWith('/') ? this.baseUrl.slice(0, -1) : this.baseUrl;
		const path = url.startsWith('/') ? url.slice(1) : url;
		return `${base}/${path}`;
	}

	private getConfig(config: Partial<HttpConfig>): HttpConfig {
		return this.interceptors.request?.(config as HttpConfig) ?? (config as HttpConfig);
	}

	private async processResponse(response: HttpResponse): Promise<HttpResponse> {
		let _response = response;
		if (response.response.ok) {
			if (this.interceptors.response?.success) {
				_response = this.interceptors.response.success(response);
			}
		} else {
			if (this.interceptors.response?.error) {
				_response = await this.interceptors.response.error(response, this.internalFetch);
			}
		}

		if (!_response.response.ok) {
			throw new HttpError(_response.response.status, _response.response, _response.config);
		}
		return _response;
	}

	async get(url: string, config: Partial<HttpConfigWithoutMethod> = {}) {
		let finalConfig = this.getConfig(config);
		finalConfig = { ...finalConfig, method: 'GET', url };
		const response = await this.internalFetch(this.buildUrl(url), finalConfig);
		return this.processResponse({ response, config: finalConfig as any });
	}

	async post(url: string, data: any, config: Partial<HttpConfigWithoutMethod> = {}) {
		return this.sendWithBody('POST', url, data, config);
	}

	async put(url: string, data: any, config: Partial<HttpConfigWithoutMethod> = {}) {
		return this.sendWithBody('PUT', url, data, config);
	}

	async patch(url: string, data: any, config: Partial<HttpConfigWithoutMethod> = {}) {
		return this.sendWithBody('PATCH', url, data, config);
	}

	async delete(url: string, config: Partial<HttpConfigWithoutMethod> = {}) {
		let finalConfig = this.getConfig(config);
		finalConfig = {
			method: 'DELETE',
			...finalConfig,
			url
		};
		const response = await this.internalFetch(this.buildUrl(url), finalConfig);
		return this.processResponse({ response, config: finalConfig as HttpConfig });
	}

	private async sendWithBody(
		method: 'POST' | 'PUT' | 'PATCH',
		url: string,
		data: any,
		config: Partial<HttpConfigWithoutMethod> = {}
	) {
		let finalConfig = this.getConfig(config);
		const isFormData = data instanceof FormData;
		const headers = isFormData ? finalConfig.headers : { 'Content-Type': 'application/json', ...finalConfig.headers };

		const body = isFormData ? data : JSON.stringify(data);

		finalConfig = { ...finalConfig, method, url, headers, body };
		const response = await this.internalFetch(this.buildUrl(url), finalConfig);
		return this.processResponse({ response, config: finalConfig as HttpConfig });
	}

	async make(config: Partial<HttpConfig>) {
		const finalConfig = this.getConfig(config);
		const response = await this.internalFetch(this.buildUrl(finalConfig.url || ''), finalConfig);
		return this.processResponse({ response, config: finalConfig as HttpConfig });
	}

	async getJson<T = any>(url: string, config: Partial<HttpConfigWithoutMethod> = {}): Promise<T> {
		const resp = await this.get(url, config);
		return resp.response.json();
	}

	async postJson<T = any>(url: string, data: any, config: Partial<HttpConfigWithoutMethod> = {}): Promise<T> {
		const resp = await this.post(url, data, config);
		return resp.response.json();
	}

	async putJson<T = any>(url: string, data: any, config: Partial<HttpConfigWithoutMethod> = {}): Promise<T> {
		const resp = await this.put(url, data, config);
		return resp.response.json();
	}

	async deleteJson<T = any>(url: string, config: Partial<HttpConfigWithoutMethod> = {}): Promise<T> {
		const resp = await this.delete(url, config);
		return resp.response.json();
	}

	async patchJson<T = any>(url: string, data: any, config: Partial<HttpConfigWithoutMethod> = {}): Promise<T> {
		const resp = await this.patch(url, data, config);
		return resp.response.json();
	}

	async getBlob(url: string, config: Partial<HttpConfigWithoutMethod> = {}): Promise<Blob> {
		const resp = await this.get(url, config);
		return resp.response.blob();
	}

	async getText(url: string, config: Partial<HttpConfigWithoutMethod> = {}): Promise<string> {
		const resp = await this.get(url, config);
		return resp.response.text();
	}
}

let isRefreshing = false;
let failedQueue: FailedRequest[] = [];

const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';
const baseUrl = `${backendUrl}/api`;

const processQueue = (error: any, token: string | null = null) => {
	failedQueue.forEach((prom) => {
		if (error) {
			prom.reject(error);
		} else {
			prom.resolve(token!);
		}
	});

	failedQueue = [];
};

function requestInterceptor(config: HttpConfig): HttpConfig {
	const token = clientStorage.getItem('auth_token');
	if (token) {
		config.headers = {
			...config.headers,
			Authorization: `Bearer ${token}`
		};
	}
	return config;
}

async function responseInterceptor(error: HttpResponse, internalFetch: FetchFunction): Promise<HttpResponse> {
	const loggedIn = !!clientStorage.getItem('auth_token');
	if (!loggedIn) {
		return Promise.reject(error);
	}

	const originalRequest = error.config;
	let retry = false;

	const keepSession = clientStorage.getItem('keep_session');
	if (error.response?.status === 401 && keepSession !== 'true') {
		clientStorage.clear();
		window.location.href = '/login';
		return Promise.reject(error);
	}

	if (error.response?.status === 401 && !retry) {
		retry = true;

		if (isRefreshing) {
			return new Promise((resolve, reject) => {
				failedQueue.push({
					resolve: (token: string) => {
						originalRequest.headers = {
							...originalRequest.headers,
							Authorization: `Bearer ${token}`
						};
						resolve(clientHttp.make(originalRequest));
					},
					reject: (err: any) => reject(err)
				});
			});
		}

		isRefreshing = true;

		try {
			const refreshToken = clientStorage.getItem('refresh_token');
			const token = clientStorage.getItem('auth_token');
			if (!refreshToken) throw new Error('No refresh token found');

			const resp = await internalFetch(`${baseUrl}/auth/refresh`, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					Authorization: `Bearer ${token}`
				},
				body: JSON.stringify({ refreshToken })
			});
			const data = await resp.json();
			clientStorage.setItem('auth_token', data.token);
			clientStorage.setItem('refresh_token', data.refreshToken);
			processQueue(null, data.token);

			originalRequest.headers = {
				...originalRequest.headers,
				Authorization: `Bearer ${data.token}`
			};

			return clientHttp.make(originalRequest);
		} catch (err) {
			processQueue(err, null);
			clientStorage.clear();
			window.location.href = '/login';
			return Promise.reject(err);
		}
	}

	return Promise.reject(error);
}

const clientHttp = HTTP.create({
	baseUrl: baseUrl
});
clientHttp.interceptors.request = requestInterceptor;
clientHttp.interceptors.response = {
	error: responseInterceptor
};

const serverHttp = (fetch: FetchFunction) => {
	const http = HTTP.create({
		baseUrl: baseUrl
	});
	http.fetch = fetch;
	http.interceptors.request = requestInterceptor;
	http.interceptors.response = {
		error: responseInterceptor
	};
	return http;
};

export { clientHttp, serverHttp };
