'use client';

import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import Link from 'next/link';
import NavbarLink from './NavbarLink';
import SideNavbarLink from './SideNavbarLink';
import Image from 'next/image';
import SearchBox from './Search/SearchBox';
import { useState } from 'react';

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
    <Link href='https://github.com/tonkitcstu'>
      <Image src='/images/github.svg' alt='No Image' width={28} height={28} />
    </Link>
  );
}

function TonkitIcon() {
  return (
    <Link href='/'>
      <Image
        className='flex items-center'
        src='/images/icon.svg'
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
    <header className='md:sticky top-0 z-50'>
      <Sheet open={open} onOpenChange={setOpen}>
        <ul className='flex justify-between items-center w-dvw p-5 md:hidden'>
          <TonkitIcon />
          <ul className='flex space-x-5 items-center'>
            <SearchBox />
            <GitHubIcon />
            <SheetTrigger asChild>
              <button className='outline-none'>
                <MenuIcon />
                <span className='sr-only'>Tonkit Toggle navigation menu</span>
              </button>
            </SheetTrigger>
          </ul>
        </ul>
        <SheetContent side='right' className='outline-none'>
          <div className='grid gap-2 py-6'>
            <SideNavbarLink onOpen={setOpen} href='/'>
              Home
            </SideNavbarLink>
            <SideNavbarLink onOpen={setOpen} href='/blogs'>
              Blogs
            </SideNavbarLink>
            <SideNavbarLink onOpen={setOpen} href='/projects'>
              Projects
            </SideNavbarLink>
            <SideNavbarLink onOpen={setOpen} href='/publications'>
              Publications
            </SideNavbarLink>
            <SideNavbarLink onOpen={setOpen} href='/members'>
              Members
            </SideNavbarLink>
          </div>
        </SheetContent>
      </Sheet>
      <nav className='hidden justify-between items-center md:flex h-15 w-screen md:px-5 lg:px-20 py-2 bg-white backdrop-blur-lg bg-opacity-30'>
        <TonkitIcon />
        <ul className='flex items-center space-x-2 lg:space-x-5'>
          <SearchBox />
          <div className='text-gray-500 font-light'>|</div>
          <NavbarLink href='/'>Home</NavbarLink>
          <NavbarLink href='/blogs'>Blogs</NavbarLink>
          <NavbarLink href='/projects'>Projects</NavbarLink>
          <NavbarLink href='/publications'>Publications</NavbarLink>
          <NavbarLink href='/members'>Members</NavbarLink>
          <div className='text-gray-500 font-light'>|</div>
          <GitHubIcon />
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
