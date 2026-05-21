import './globals.css';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Inter } from 'next/font/google';

export const metadata: Metadata = {
  title: 'Tonkit Lab',
  description: '',
  viewport: 'width=device-width, initial-scale=1.0',
};

const inter = Inter({
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-inter',
  subsets: ['latin'],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en' className={`${inter.variable} font-inter`}>
      <body className={`flex min-h-screen flex-col bg-white`}>
        <Navbar />
        <main className='mb-auto'>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
