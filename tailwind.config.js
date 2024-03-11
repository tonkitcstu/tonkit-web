/** @type {import('tailwindcss').Config} */

module.exports = {
	content: ['./components/**/*.{ts,tsx,mdx}', './app/**/*.{ts,tsx,mdx}'],
	theme: {
		container: {
			center: true,
			padding: "1.5rem",
			screens: {
			xl: "1280px",
			},
		},
		colors: {
			transparent: 'transparent',
			current: 'currentColor',
			blue: {
				DEFAULT: '#4456dd',
				700: '#5b6be1',
				600: '#7380e5',
				500: '#8a95ea',
				400: '#a2abee',
				300: '#b9c0f2',
				200: '#d0d5f6',
				100: '#e8eafb',
			},
			black: {
				DEFAULT: '#2c2c2c',
				700: '#464646',
				600: '#616161',
				500: '#7b7b7b',
				400: '#959595',
				300: '#b0b0b0',
				200: '#cacaca',
				100: '#fbfbfb',
			},
			white: '#fbfbfb',
			error: '#F03D3E',
			carot: {
				DEFAULT: '#FF9D73',
				700: '#F67944'
			},
		},
		fontFamily: {
			kanit: ['Kanit', 'sans-serif'],
		},
	},
}
