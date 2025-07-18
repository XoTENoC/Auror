import type { StorybookConfig } from "@storybook/vue3-vite"

const config: StorybookConfig = {
	stories: [
		'../app/**/*.stories.@(js|jsx|ts|tsx|mdx)',
	],
	addons: [
	],
	framework: {
		name: '@storybook/vue3-vite',
		options: {
			docgen: 'vue-component-meta'
		},
	},
	viteFinal: async (config) => {
		// Add Nuxt 4 compatible aliases
		config.resolve = config.resolve || {}
		config.resolve.alias = {
			...config.resolve.alias,
			'~': process.cwd(),
			'@': process.cwd(),
			'~~': process.cwd(),
			'@@': process.cwd()
		}

		return config
	},
}

export default config