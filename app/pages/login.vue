<template>
	<div>
		<h1 class="text-2xl font-bold text-center mb-6">Login</h1>

		<form class="space-y-4" @submit.prevent="signIn">
			<input
				v-model="email"
				type="email"
				placeholder="Email"
				class="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring"
			/>

			<input
				v-model="password"
				type="password"
				placeholder="Password"
				class="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring"
			/>

			<button
				type="submit"
				class="w-full bg-black text-white py-2 rounded-lg hover:opacity-90"
				:disabled="loading"
			>
				{{ loading ? 'Entrando...' : 'Sign in' }}
			</button>
		</form>
	</div>
</template>

<script setup lang="ts">
	import type { User } from '@supabase/supabase-js';

	definePageMeta({
		layout: 'auth-layout',
	});

	const userStore = useUserStore();

	const router = useRouter();
	const client = useSupabaseClient();
	const { showAlert } = useNotification();

	const loading = ref(false);
	const email = ref('');
	const password = ref('');

	/**
	 * Login
	 */
	async function signIn() {
		loading.value = true;

		const { data, error } = await client.auth.signInWithPassword({
			email: email.value,
			password: password.value,
		});

		if (error || !data.session || !data.user) {
			showAlert({
				title: 'Erro no login',
				description: 'Credenciais inválidas, tente novamente.',
				color: 'red',
			});
			loading.value = false;
			return;
		}

		await handleAuthenticatedUser(data.user, data.session.access_token);
	}

	/**
	 * Sessão já existente
	 */
	onMounted(async () => {
		const { data } = await client.auth.getSession();

		if (data.session?.user) {
			await handleAuthenticatedUser(
				data.session.user,
				data.session.access_token
			);
		}
	});

	/**
	 * Centraliza pós-login
	 */
	async function handleAuthenticatedUser(user: User, token: string) {
		userStore.setUser(user);
		const authToken = useCookie('auth_token', {
			maxAge: 60 * 60 * 24 * 7,
			secure: true,
			sameSite: 'strict',
		});

		authToken.value = token;

		router.push('/');
	}
</script>
