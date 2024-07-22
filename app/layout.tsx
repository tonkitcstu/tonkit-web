import './globals.css';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Kanit } from 'next/font/google';

export const metadata: Metadata = {
  title: 'Tonkit Lab',
  description: '',
  viewport: 'width=device-width, initial-scale=1.0',
};

const kanit = Kanit({
  weight: ['400', '500', '600', '700'],
  variable: '--font-kanit',
  style: ['normal', 'italic'],
  subsets: ['latin', 'thai'],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en' className={`${kanit.variable} font-kanit`}>
      <body className={`flex min-h-screen flex-col bg-white`}>
        <div className='sticky top-0 z-50'>
          <Navbar />
        </div>
        <main className='mb-auto'>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
