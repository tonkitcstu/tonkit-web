'use client';

import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import Link from 'next/link';
import NavbarLink from './NavbarLink';
import SideNavbarLink from './SideNavbarLink';
import Image from 'next/image';
import { useState } from 'react';
import { withBasePath } from '@/lib/base-path';

function MenuIcon() {
  return (
    <svg
      className='h-6'
      xmlns='http://www.w3.org/2000/svg'
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
    >
      <line x1='4' x2='20' y1='12' y2='12' />
      <line x1='4' x2='20' y1='6' y2='6' />
      <line x1='4' x2='20' y1='18' y2='18' />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <Link href='https://github.com/tonkitcstu' target='_blank' rel='noopener noreferrer' className='text-[#4a5565] hover:text-[#0092b8] transition-colors'>
      <svg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='currentColor'>
        <path d='M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z' />
      </svg>
    </Link>
  );
}

function TonkitIcon() {
  return (
    <Link href='/'>
      <Image
        className='flex items-center'
        src={withBasePath('/images/icon.svg')}
        alt='@tonkit'
        width={58}
        height={58}
      />
    </Link>
  );
}

const Navbar: React.FunctionComponent = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className='sticky top-0 z-50'>
      <Sheet open={open} onOpenChange={setOpen}>
        <div className='flex justify-between items-center px-5 py-3 md:hidden bg-white border-b border-[#f3f4f6]'>
          <TonkitIcon />
          <div className='flex items-center gap-4'>
            <GitHubIcon />
            <SheetTrigger asChild>
              <button className='outline-none'>
                <MenuIcon />
                <span className='sr-only'>Tonkit Toggle navigation menu</span>
              </button>
            </SheetTrigger>
          </div>
        </div>
        <SheetContent side='right' className='outline-none'>
          <div className='grid gap-2 py-6'>
            <SideNavbarLink onOpen={setOpen} href='/'>Home</SideNavbarLink>
            <SideNavbarLink onOpen={setOpen} href='/blogs'>Blogs</SideNavbarLink>
            <SideNavbarLink onOpen={setOpen} href='/projects'>Projects</SideNavbarLink>
            <SideNavbarLink onOpen={setOpen} href='/publications'>Publications</SideNavbarLink>
            <SideNavbarLink onOpen={setOpen} href='/members'>Members</SideNavbarLink>
          </div>
        </SheetContent>
      </Sheet>
      <nav className='hidden md:flex justify-between items-center h-[61px] w-screen px-[60px] bg-white border-b border-[#f3f4f6]'>
        <TonkitIcon />
        <div className='flex items-center gap-6'>
          <NavbarLink href='/'>Home</NavbarLink>
          <NavbarLink href='/blogs'>Blogs</NavbarLink>
          <NavbarLink href='/projects'>Projects</NavbarLink>
          <NavbarLink href='/publications'>Publications</NavbarLink>
          <NavbarLink href='/members'>Members</NavbarLink>
          <GitHubIcon />
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
