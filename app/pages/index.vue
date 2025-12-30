<template>
	<div>
		olas
		<LucideSearch :size="24" color="blue" />
		<User size="24" color="red" />

		<InputFile />

		<button @click="logout">Sair</button>
	</div>
</template>
<script setup lang="ts">
	definePageMeta({
		middleware: 'auth',
	});

	const supabase = useSupabaseClient();
	const router = useRouter();
	async function logout() {
		const { error } = await supabase.auth.signOut();

		if (error) {
			console.error(error);
		} else {
			router.push('/login');
		}
	}
</script>
