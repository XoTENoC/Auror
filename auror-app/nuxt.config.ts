// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	compatibilityDate: '2025-07-15',
	devtools: { enabled: true },
	modules: [
		'@nuxtjs/tailwindcss',
		'@nuxtjs/storybook',
		'@nuxt/icon',
		'@nuxt/fonts'
	],
	storybook: {
		url: 'http://localhost:6006',
		storybookRoute: '/__storybook__',
		port: 6006,
	},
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