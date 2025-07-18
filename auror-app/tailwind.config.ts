import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
	theme: {
		extend: {
			fontFamily: {
				sans: ['Inter', 'sans-serif'],
				heading: ['Roboto', 'sans-serif'],
			},
		},
	},
	content: [],
	plugins: [],
}
