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
		options: {
			nextConfigPath: '../next.config.js',
		},
	},
	docs: {
		autodocs: 'tag',
		defaultName: 'Documentation',
	},
	webpackFinal: (config) => {
		const resolve = config.resolve
		if (!resolve) return config
		resolve.modules = [path.resolve(__dirname, '..'), 'node_modules']
		resolve.alias = {
			...resolve.alias,
			'@/components': path.resolve(__dirname, '../_utils'),
			'@/screens': path.resolve(__dirname, '../(screens)'),
			'@/utils': path.resolve(__dirname, '../utils'),
			'@/app': path.resolve(__dirname, '../app'),
		}
		return config
	},
}
export default config
