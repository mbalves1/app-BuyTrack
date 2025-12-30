import tailwindcss from '@tailwindcss/vite';
// https://nuxt.com/docs/api/configuration/nuxt-config

export default defineNuxtConfig({
	compatibilityDate: '2025-07-15',
	devtools: { enabled: true },
	modules: [
		'@nuxt/eslint',
		'@nuxt/fonts',
		'@nuxtjs/supabase',
		'@pinia/nuxt',
		'nuxt-lucide-icons',
	],
	css: ['./app/assets/css/main.css'],
	vite: {
		plugins: [tailwindcss()],
	},
	imports: {
		dirs: ['app/stores'],
	},
	lucide: {
		namePrefix: 'Lucide',
	},
});
