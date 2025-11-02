<script lang="ts">
	import { goto } from '$app/navigation';
	import { Checkbox, InputText } from '$lib/components';
	import { useForm } from '$lib/hooks/useForm.svelte';
	import { useToast } from '$lib/hooks/useToast.svelte';
	import { authService } from '$lib/services/auth.service';
	import { SvelteToast } from '@zerodevx/svelte-toast';
	import z from 'zod';

	const form = useForm(
		{
			username: '',
			password: '',
			rememberMe: false
		},
		z.object({
			username: z.string().min(1, 'El correo o teléfono es obligatorio'),
			password: z.string().min(1, 'La contraseña es obligatoria')
		})
	);
	const toast = useToast();

	async function handleSubmit(event: Event) {
		event.preventDefault();
		if (!form.validate()) {
			return;
		}

		try {
			await authService.login(form.data.username, form.data.password, form.data.rememberMe);
			goto('/dashboard');
		} catch (error) {
			toast.error('Error al iniciar sesión. Por favor, verifica tus credenciales e intenta nuevamente.');
		}
	}
</script>

<div class="max-h-screen overflow-hidden font-display antialiased">
	<div class="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden p-4">
		<!-- Background Image & Gradient -->
		<div class="absolute inset-0 z-[-1]">
			<img
				class="h-full w-full object-cover"
				data-alt="Un llamativo automóvil deportivo amarillo contra un fondo oscuro, destacando su diseño elegante y faros."
				src="/img/login-bg-3.jpg"
				alt="Automóvil deportivo amarillo"
			/>
			<div
				class="absolute inset-0 bg-linear-to-t from-background-dark via-background-dark/80 to-background-dark/20"
			></div>
		</div>
		<div class="w-full max-w-sm">
			<!-- Logo -->
			<div class="mb-6 flex justify-center">
				<svg class="h-10 w-auto text-white" fill="none" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
					<path d="M20 0L40 20L20 40L0 20L20 0Z" fill="currentColor"></path>
					<path d="M20 7.5L32.5 20L20 32.5L7.5 20L20 7.5Z" fill="#101922"></path>
				</svg>
			</div>
			<!-- Login Card -->
			<div class="w-full rounded-xl border border-white/10 bg-gray-900/50 p-6 shadow-xl backdrop-blur-lg sm:p-8">
				<div class="space-y-6">
					<h2 class="text-center text-xl leading-tight font-bold tracking-tight text-white">
						Inicia sesión en tu cuenta
					</h2>
					<form class="space-y-4" onsubmit={handleSubmit} novalidate>
						<InputText
							label="Correo o Teléfono"
							placeholder="Ingresa tu correo o teléfono"
							type="email"
							icon="person"
							error={form.errors.username}
							bind:value={form.data.username}
						/>

						<InputText
							label="Contraseña"
							icon="lock"
							placeholder="Ingresa tu contraseña"
							type="password"
							bind:value={form.data.password}
						/>

						<div class="flex items-center justify-between">
							<Checkbox id="remember-me" label="Recordarme" bind:checked={form.data.rememberMe} />

							<div class="text-sm">
								<a class="font-medium text-primary hover:underline" href="#!"> ¿Olvidaste tu contraseña? </a>
							</div>
						</div>
						<button
							class="flex w-full justify-center rounded-lg bg-primary px-3 py-3 text-base leading-6 font-bold text-white shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
							type="submit"
						>
							Ingresar
						</button>
					</form>
					<div class="relative">
						<div class="absolute inset-0 flex items-center">
							<div class="w-full border-t border-slate-700"></div>
						</div>
						<div class="relative flex justify-center text-sm">
							<span class="bg-gray-900/0 px-2 text-slate-400 backdrop-blur-sm"> o continúa con </span>
						</div>
					</div>
					<div class="grid grid-cols-2 gap-3">
						<button
							class="flex w-full items-center justify-center gap-2 rounded-lg bg-white/10 px-3 py-2.5 text-sm font-semibold text-white shadow-sm ring-1 ring-white/20 transition-colors ring-inset hover:bg-white/20"
						>
							<svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
								<path
									d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
									fill="#4285F4"
								></path>
								<path
									d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
									fill="#34A853"
								></path>
								<path
									d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
									fill="#FBBC05"
								></path>
								<path
									d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
									fill="#EA4335"
								></path>
							</svg>
							Google
						</button>
						<button
							class="flex w-full items-center justify-center gap-2 rounded-lg bg-white/10 px-3 py-2.5 text-sm font-semibold text-white shadow-sm ring-1 ring-white/20 transition-colors ring-inset hover:bg-white/20"
						>
							<svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
								<path
									d="M17.1,3.42C15.35,3.42 14,4.44 14,5.92C14,7.44 15.39,8.42 17.18,8.42C18.89,8.42 20.24,7.38 20.24,5.84C20.2,4.41 18.89,3.42 17.1,3.42M13.6,20.22L13.56,20.26C12.45,22.38 10.11,23.14 8.28,22.2C6.41,21.22 5.5,19.06 6.31,17.14C6.43,16.84 6.58,16.54 6.75,16.27C4.16,15.74 3.28,14.61 3.28,12.06C3.28,9.74 4.88,8.22 7.76,8.22C9.22,8.22 10.61,8.79 11.5,9.63C10.82,10.04 10.28,10.79 10.28,11.83C10.28,13.39 11.45,14.33 12.63,14.33C13.88,14.33 14.92,13.35 14.92,12.06C14.92,11.72 14.88,11.39 14.79,11.08C15.4,10.12 16.58,9.58 17.59,9.58C18.83,9.58 19.88,10.12 20.44,11.04C20.75,12.9 18.89,14.42 18.89,14.42C18.89,14.42 20.06,14.92 20.52,16.23C20.94,17.43 20.36,18.88 19.92,19.67C19.32,20.75 18.11,21.84 16.7,21.84C15.38,21.84 14.5,21.16 13.6,20.22Z"
								></path>
							</svg>
							Apple
						</button>
					</div>
					<p class="text-center text-sm text-slate-400">
						¿No tienes una cuenta?
						<a class="leading-6 font-semibold text-primary hover:underline" href="#!">Regístrate</a>
					</p>
				</div>
			</div>
		</div>
	</div>
</div>

<SvelteToast
	options={{
		duration: 3000
	}}
/>
