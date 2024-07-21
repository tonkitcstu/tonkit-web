import './globals.css';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Tonkit Lab',
  description: '',
  viewport: 'width=device-width, initial-scale=1.0',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html className='font-kanit' lang='en'>
      <body className={`flex flex-col  min-h-screen bg-white`}>
        <div className='sticky top-0 z-50'>
          <Navbar />
        </div>
        <main className='mb-auto'>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
