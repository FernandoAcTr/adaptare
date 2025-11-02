<div class="bg-background-light font-display text-neutral-text dark:bg-background-dark dark:text-gray-200">
	<div class="flex h-screen">
		<!-- SideNavBar -->
		<aside
			class="flex w-64 shrink-0 flex-col border-r border-border-light bg-card-light p-4 dark:border-border-dark dark:bg-card-dark"
		>
			<div class="mb-6 flex items-center gap-3 p-2">
				<span class="material-symbols-outlined text-3xl text-primary"> brand_awareness </span>
				<h1 class="text-xl font-bold text-neutral-text dark:text-white">FisioTrack</h1>
			</div>
			<div class="flex h-full flex-col justify-between">
				<div class="flex flex-col gap-2">
					<a
						class="flex items-center gap-3 rounded-lg bg-primary/10 px-3 py-2 text-primary dark:bg-primary/20"
						href="#!"
					>
						<span class="material-symbols-outlined">home</span>
						<p class="text-sm font-medium">Inicio</p>
					</a>
					<a class="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700" href="#!">
						<span class="material-symbols-outlined">person</span>
						<p class="text-sm font-medium">Perfil</p>
					</a>
					<a class="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700" href="#!">
						<span class="material-symbols-outlined">emoji_events</span>
						<p class="text-sm font-medium">Logros</p>
					</a>
					<a class="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700" href="#!">
						<span class="material-symbols-outlined">calendar_month</span>
						<p class="text-sm font-medium">Citas</p>
					</a>
					<a class="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700" href="#!">
						<span class="material-symbols-outlined">assignment</span>
						<p class="text-sm font-medium">Rutinas</p>
					</a>
				</div>
				<div class="flex flex-col gap-4">
					<div class="flex flex-col gap-1 border-t border-border-light pt-4 dark:border-border-dark">
						<a class="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700" href="#!">
							<span class="material-symbols-outlined">settings</span>
							<p class="text-sm font-medium">Ajustes</p>
						</a>
						<a
							class="flex items-center gap-3 rounded-lg px-3 py-2 text-red-600 hover:bg-gray-100 dark:text-red-500 dark:hover:bg-gray-700"
							href="#!"
						>
							<span class="material-symbols-outlined">logout</span>
							<p class="text-sm font-medium">Cerrar Sesión</p>
						</a>
					</div>
				</div>
			</div>
		</aside>
		<!-- Main Content -->
		<main class="flex-1 overflow-y-auto">
			<div class="p-6 lg:p-8">
				<!-- ToolBar -->
				<div class="mb-4 flex justify-end gap-6">
					<div class="flex gap-2">
						<button
							class="relative rounded-full p-2 text-neutral-text hover:bg-gray-200 dark:text-gray-300 dark:hover:bg-gray-700"
						>
							<span class="material-symbols-outlined">notifications</span>
							<span
								class="absolute top-1 right-1 block h-2.5 w-2.5 rounded-full bg-secondary ring-2 ring-background-light dark:ring-background-dark"
							></span>
						</button>
					</div>

					<div class="flex items-center gap-3">
						<div
							class="aspect-square size-10 rounded-full bg-cover bg-center bg-no-repeat"
							data-alt="Avatar de Carlos Mendoza"
							style="
                  background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuA_s-vXGEYnMOaJhl_06iemSQZHAn5HmfU-poFM-7xbVHNBPgS0pxtaI4egKdlu48fCfUjxcj2ymUTUV4DyHtlU2tc0ygyLzCyyxaUY2xa96iYGFItQX6Ptvx1wQ8WSGomKutXR-eAvZnC_vk87a8PjkJLgYhJ7luYZkzsKxoJrx1rB3Jp6Y27l-kWAL7Pd5ikLCU8arMGbefWZq5D2jmm1EtNbDy1z_53MxEvQXp9PzEmMvtUCwaoeJYYIJFp2C38bLetkWydxxtvf');
                "
						></div>
						<div class="flex flex-col">
							<h1 class="text-base leading-normal font-medium text-neutral-text dark:text-white">Carlos Mendoza</h1>
							<p class="text-sm leading-normal font-normal text-gray-500 dark:text-gray-400">Paciente</p>
						</div>
					</div>
				</div>
				<!-- PageHeading -->
				<div class="mb-6 flex flex-wrap justify-between gap-3">
					<p class="text-4xl leading-tight font-black tracking-[-0.033em] text-neutral-text dark:text-white">
						Buenos días, Carlos
					</p>
				</div>
				<!-- Charts -->
				<div class="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
					<div
						class="flex flex-col gap-2 rounded-xl border border-border-light bg-card-light p-6 dark:border-border-dark dark:bg-card-dark"
					>
						<p class="text-base leading-normal font-medium text-neutral-text dark:text-gray-200">Rango de Movimiento</p>
						<p class="tracking-light truncate text-4xl leading-tight font-bold text-neutral-text dark:text-white">
							120°
						</p>
						<div class="flex items-center gap-1">
							<span class="material-symbols-outlined text-base text-green-500">trending_up</span>
							<p class="text-sm leading-normal font-medium text-green-500">+5%</p>
							<p class="text-sm leading-normal font-normal text-gray-500 dark:text-gray-400">vs la semana pasada</p>
						</div>
					</div>
					<div
						class="flex flex-col gap-2 rounded-xl border border-border-light bg-card-light p-6 dark:border-border-dark dark:bg-card-dark"
					>
						<p class="text-base leading-normal font-medium text-neutral-text dark:text-gray-200">Nivel de Dolor</p>
						<p class="tracking-light truncate text-4xl leading-tight font-bold text-neutral-text dark:text-white">
							2/10
						</p>
						<div class="flex items-center gap-1">
							<span class="material-symbols-outlined text-base text-green-500">trending_down</span>
							<p class="text-sm leading-normal font-medium text-green-500">-10%</p>
							<p class="text-sm leading-normal font-normal text-gray-500 dark:text-gray-400">vs la semana pasada</p>
						</div>
					</div>
					<div
						class="flex flex-col gap-2 rounded-xl border border-border-light bg-card-light p-6 dark:border-border-dark dark:bg-card-dark"
					>
						<p class="text-base leading-normal font-medium text-neutral-text dark:text-gray-200">Adherencia</p>
						<p class="tracking-light truncate text-4xl leading-tight font-bold text-neutral-text dark:text-white">
							92%
						</p>
						<div class="flex items-center gap-1">
							<span class="material-symbols-outlined text-base text-green-500">trending_up</span>
							<p class="text-sm leading-normal font-medium text-green-500">+2%</p>
							<p class="text-sm leading-normal font-normal text-gray-500 dark:text-gray-400">vs el mes pasado</p>
						</div>
					</div>
				</div>
				<div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
					<!-- Recommended Exercises & Appointments Column -->
					<div class="flex flex-col gap-6 lg:col-span-2">
						<!-- SectionHeader -->
						<h2 class="text-2xl leading-tight font-bold tracking-[-0.015em] text-neutral-text dark:text-white">
							Ejercicios Recomendados
						</h2>
						<div class="grid grid-cols-1 gap-6 md:grid-cols-2">
							<!-- Exercise Card 1 -->
							<div
								class="flex flex-col gap-4 rounded-xl border border-border-light bg-card-light p-4 dark:border-border-dark dark:bg-card-dark"
							>
								<div
									class="h-40 w-full rounded-lg bg-cover bg-center"
									data-alt="Una persona haciendo estiramiento de isquiotibiales"
									style="
                      background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuCRbDZd7PaQdvlSBBaQeQ01OVQwV82iVuCtuyzRVA7hccO49Aj83sJWI4OJXxljZ-QPzkmW9pEaREIkmsbL_a2xS4YExgVuHHppldrumusnmoa20I4g89ectsmRtVw1Asr9v6eP-eukMdTL_-qMuukuGLdhds9mCUH4IB6-ETYFsbmp0jrnVjA0gSywt_WCBRpS9NqQ3xKjCr2fQcD19_w5ng4HrC0icnaP3i2U-z9jsh5OdmXV58_X5ID0dPvIlUaJuaqerlKrkyNJ');
                    "
								></div>
								<div class="flex flex-col gap-2">
									<h3 class="text-lg font-bold text-neutral-text dark:text-white">Estiramiento de Isquiotibiales</h3>
									<p class="text-sm text-gray-500 dark:text-gray-400">3 series de 30 segundos</p>
									<button
										class="mt-2 w-full rounded-lg bg-primary px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-primary/90"
									>
										Iniciar Ejercicio
									</button>
								</div>
							</div>
							<!-- Exercise Card 2 -->
							<div
								class="flex flex-col gap-4 rounded-xl border border-border-light bg-card-light p-4 dark:border-border-dark dark:bg-card-dark"
							>
								<div
									class="h-40 w-full rounded-lg bg-cover bg-center"
									data-alt="Una persona realizando elevaciones de talones"
									style="
                      background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuAWuTfJqWGe33RMnuEOF1aim_Qv8VYu6I3Ccgg8knrGVQs02LOE7hBFHT72y26-kD2G4E8-jFOujXpkQQrl7Kp8E1M7uxThzq5RlzH5tiWScN40fOd-al0bjzqBlyDP_rLWwVX0AGjl6zL8uVrIziYkaAwu8HT-D0_l2lw7P_Z8bJ20u4DdrY7fJkMsxxVtasMWlxT2uInS-EApiuhJSLglIApVTHO8N0FSJTybaOo7ISdRpTS5EsHrOVNvpOyiXqqh3ct7rnCjp3XK');
                    "
								></div>
								<div class="flex flex-col gap-2">
									<h3 class="text-lg font-bold text-neutral-text dark:text-white">Elevación de Talones</h3>
									<p class="text-sm text-gray-500 dark:text-gray-400">3 series de 15 repeticiones</p>
									<button
										class="mt-2 w-full rounded-lg bg-primary px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-primary/90"
									>
										Iniciar Ejercicio
									</button>
								</div>
							</div>
						</div>
						<a class="text-center text-sm font-medium text-primary hover:underline" href="#!"
							>Ver todos los ejercicios</a
						>
					</div>
					<!-- Appointments & Achievements Column -->
					<div class="flex flex-col gap-6">
						<!-- Appointments -->
						<div
							class="rounded-xl border border-border-light bg-card-light p-6 dark:border-border-dark dark:bg-card-dark"
						>
							<h2 class="mb-4 text-2xl leading-tight font-bold tracking-[-0.015em] text-neutral-text dark:text-white">
								Citas Próximas
							</h2>
							<div class="flex flex-col gap-4">
								<div class="flex items-center gap-4">
									<div
										class="flex flex-col items-center justify-center rounded-lg bg-primary/10 p-3 text-primary dark:bg-primary/20"
									>
										<span class="text-sm font-bold">DIC</span>
										<span class="text-2xl font-black">15</span>
									</div>
									<div>
										<p class="font-semibold text-neutral-text dark:text-white">Sesión de Seguimiento</p>
										<p class="text-sm text-gray-500 dark:text-gray-400">10:30 AM - con Dr. Elena Ríos</p>
									</div>
								</div>
								<div class="flex items-center gap-4">
									<div
										class="flex flex-col items-center justify-center rounded-lg bg-gray-100 p-3 text-gray-600 dark:bg-gray-700 dark:text-gray-300"
									>
										<span class="text-sm font-bold">DIC</span>
										<span class="text-2xl font-black">22</span>
									</div>
									<div>
										<p class="font-semibold text-neutral-text dark:text-white">Revisión de Progreso</p>
										<p class="text-sm text-gray-500 dark:text-gray-400">11:00 AM - con Dr. Elena Ríos</p>
									</div>
								</div>
							</div>
						</div>
						<!-- Achievements -->
						<div
							class="rounded-xl border border-border-light bg-card-light p-6 dark:border-border-dark dark:bg-card-dark"
						>
							<h2 class="mb-4 text-2xl leading-tight font-bold tracking-[-0.015em] text-neutral-text dark:text-white">
								Logros Recientes
							</h2>
							<div class="flex items-center gap-4 rounded-lg bg-secondary/10 p-4 dark:bg-secondary/20">
								<span class="material-symbols-outlined text-4xl text-secondary">workspace_premium</span>
								<div>
									<p class="font-semibold text-neutral-text dark:text-white">¡Primera semana completada!</p>
									<p class="text-sm text-gray-600 dark:text-gray-300">Has mantenido la constancia. ¡Sigue así!</p>
								</div>
							</div>
						</div>
						<!-- Therapist Message -->
						<div
							class="rounded-xl border border-border-light bg-card-light p-6 dark:border-border-dark dark:bg-card-dark"
						>
							<h2 class="mb-4 text-2xl leading-tight font-bold tracking-[-0.015em] text-neutral-text dark:text-white">
								Mensaje del Terapeuta
							</h2>
							<div class="flex flex-col gap-3">
								<p class="line-clamp-3 text-sm text-gray-600 dark:text-gray-300">
									"Hola Carlos, he revisado tu progreso de esta semana y es excelente. Recuerda concentrarte en la
									técnica del estiramiento de isquiotibiales que vimos en la última sesión. ¡No dudes en contactarme si
									sientes alguna molestia!"
								</p>
								<a class="text-sm font-medium text-primary hover:underline" href="#!">Leer más</a>
							</div>
						</div>
					</div>
				</div>
			</div>
		</main>
	</div>
</div>
