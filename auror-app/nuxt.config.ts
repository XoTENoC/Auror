// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	compatibilityDate: '2025-07-15',
	devtools: { enabled: true },
	modules: [
		'@nuxtjs/tailwindcss',
		'@nuxt/icon',
		'@nuxt/fonts'
	],
	fonts: {
		families: [
			{ name: 'Inter', provider: 'google', weights: [400, 500, 600, 700] },
			{ name: 'Roboto', provider: 'google', weights: [400, 500, 700] },
		],
		defaults: {
			preload: true,
		},
	},
})