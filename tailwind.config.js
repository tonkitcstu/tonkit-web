/** @type {import('tailwindcss').Config} */

module.exports = {
	plugins: [require('@tailwindcss/typography')],
	content: ['./components/**/*.{ts,tsx,mdx}', './app/**/*.{ts,tsx,mdx}'],
	theme: {
		colors: {
			transparent: 'transparent',
			current: 'currentColor',
			blue: {
				DEFAULT: '#00b2ff',
				900: '#004766',
				800: '#006b99',
				700: '#1abaff',
				600: '#33c1ff',
				500: '#4dc9ff',
				400: '#66d1ff',
				300: '#80d9ff',
				200: '#99e0ff',
				100: '#b3e8ff',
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
			green: {
				DEFAULT: '#00E5BB',
				700: '#1ae8c2',
				600: '#33eac9',
				500: '#4dedcf',
				400: '#66efd6',
				300: '#80f2dd',
				200: '#99f5e4',
				100: '#b3f7eb',
			},
			white: '#fbfbfb',
			gray: {
				DEFAULT: '#323232',
				700: '#4b4b4b',
				600: '#646464',
				500: '#7e7e7e',
				400: '#979797',
				300: '#b0b0b0',
				200: '#c9c9c9',
				100: '#f6f6f6',
			},
			error: '#F03D3E',
			carot: {
				DEFAULT: '#FF9D73',
			},
		},
		fontFamily: {
			kanit: ['Kanit', 'sans-serif'],
		},
	},
}
