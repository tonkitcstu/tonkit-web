import Link from 'next/link';
import Image from 'next/image';
import { withBasePath } from '@/lib/base-path';

const Footer = () => {
  return (
    <footer className='bg-white border-t border-gray-200 mt-auto'>
      <div className='max-w-7xl mx-auto px-6 lg:px-20 py-10'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-10'>
          {/* Branding + copyright */}
          <div className='flex flex-col gap-3'>
            <Link href='/'>
              <Image
                src={withBasePath('/images/icon.svg')}
                alt='TONKIT'
                width={48}
                height={48}
              />
            </Link>
            <p className='text-sm text-black-500'>© 2024 TONKIT Lab.</p>
            <p className='text-sm text-black-500'>All rights reserved.</p>
          </div>

          {/* Location */}
          <div className='flex flex-col gap-2'>
            <h3 className='text-sm font-semibold text-black'>Location</h3>
            <address className='text-sm text-black-500 not-italic leading-6'>
              Thammasat University<br />
              Rangsit Campus<br />
              LC 2, LC 109 TONKIT Room<br />
              10120
            </address>
          </div>

          {/* Connect */}
          <div className='flex flex-col gap-2'>
            <h3 className='text-sm font-semibold text-black'>Connect with us</h3>
            <Link
              href='https://github.com/tonkitcstu'
              className='flex items-center gap-2 text-sm text-black-500 hover:text-black transition-colors w-fit'
            >
              <Image src={withBasePath('/images/github.svg')} alt='GitHub' width={18} height={18} />
              GitHub
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
