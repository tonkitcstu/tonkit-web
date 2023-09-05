import type { StorybookConfig } from '@storybook/nextjs'
const path = require('path')

const config: StorybookConfig = {
	stories: ['../**/*.mdx', '../**/*.stories.@(mjs|ts|tsx)'],
	addons: [
		'@storybook/addon-links',
		'@storybook/addon-essentials',
		'@storybook/addon-onboarding',
		'@storybook/addon-interactions',
	],
	framework: {
		name: '@storybook/nextjs',
		options: {},
	},
	docs: {
		autodocs: 'tag',
	},
	webpackFinal: (config) => {
		const resolve = config.resolve
		if (!resolve) return config
		resolve.modules = [path.resolve(__dirname, '..'), 'node_modules']
		resolve.alias = {
			...resolve.alias,
			'@/screens': path.resolve(__dirname, '../(screens)'),
			'@/components': path.resolve(__dirname, '../_utils'),
		}
		return config
	},
}
export default config
