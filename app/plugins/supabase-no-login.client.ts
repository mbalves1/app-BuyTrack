// plugins/supabase-no-login.client.ts

export default defineNuxtPlugin(() => {
	const supabase = useSupabaseClient();
	// intercepta qualquer redirecionamento automático
	supabase.auth.onAuthStateChange((event, session) => {
		console.log('Auth event:', event, session);
		// não faz nada, evita redirect
	});
});
