import React from 'react'
import Home from '@/screens/home/page'
import { Meta } from '@storybook/react'

export default {
	title: 'screens/Home',
	component: Home,
} as Meta

export const HomePage = () => <Home />