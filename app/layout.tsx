import './globals.css'
import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Tonkit Lab',
  description: '',
  viewport: "width=device-width, initial-scale=1.0",
}


export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang='th'>
      <body className={`font-kanit flex flex-col h-screen justify-between bg-white`}>
        <Navbar />
        <main className='mb-auto'> {children} </main>
        <Footer />
      </body>
    </html>
  )
}
