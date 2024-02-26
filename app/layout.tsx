import './globals.css'
import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'

export const metadata: Metadata = {
  title: 'Tonkit Lab',
  description: '',
}


export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang='th'>
      <body className={`font-kanit flex min-h-screen flex-col`}>
        <Navbar />
        {children}
      </body>
    </html>
  )
}
