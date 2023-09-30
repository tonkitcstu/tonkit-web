import './globals.css'
import type { Metadata } from 'next'
import { Kanit } from 'next/font/google'

import Footer from '@/components/Footer'
import React from 'react'
import Header from '@/components/Header'


export const metadata: Metadata = {
	title: 'Tonkit Lab',
	description: '',
}

const kanitFont = Kanit({
	weight: ['400', '500', '600', '700', '800'],
	variable: '--kanit-font',
	subsets: ['latin', 'thai'],
})

const menuData = [
	{
		title: 'Activities',
		link: '/activities',
	},
	{
		title: 'Research',
		link: '/research',
	},
	{
		title: 'Papers',
		link: '/papers',
	},
	{
		title: 'Gallery',
		link: '/gallery',
	},
	{
		title: 'Members',
		link: '/members',
	},
]

export default function RootLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<html lang='th'>
			<body className={`${kanitFont.variable} flex min-h-screen flex-col`}>
				<Header
					menuData={menuData}
					className='pb-6 text-[21px] text-[#7E7D7D] py-2 px-6 text-center md:border-b-0  md:hover:text-gray-500 md:hover:bg-transparent'
				/>
				{children}
				<Footer />
			</body>
		</html>
	)
}
