import './globals.css'
import type { Metadata } from 'next'
import { Kanit } from 'next/font/google'

import { Providers } from './providers'
import Footer from '../_components/Footer'
import Header from '../_components/header'
import React from 'react'

export const metadata: Metadata = {
	title: 'Tonkit Lab',
	description: '',
}

const kanitFont = Kanit({
	weight: ['400', '500', '600', '700', '800'],
	variable: '--kanit-font',
	subsets: ['latin', 'thai'],
})

export default function RootLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<html lang='th'>
			<body className={`${kanitFont.variable} flex min-h-screen flex-col`}>
				<Providers>
					<Header />
					{children}
					<Footer />
				</Providers>
			</body>
		</html>
	)
}
