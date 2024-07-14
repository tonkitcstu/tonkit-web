import Link from 'next/link';
import NavbarLink from './NavbarLink';
import Image from 'next/image';
import SearchBox from './SearchBox';

const Navbar: React.FunctionComponent = () => {
  return (
    <div className='sticky top-0 z-50'>
      <nav className='hidden md:flex justify-between items-center h-15 w-screen px-20 py-2 bg-white backdrop-blur-lg bg-opacity-30'>
        <Link href='/'>
          <Image
            className='flex items-center'
            src='/images/icon.svg'
            alt='No Image'
            width={58}
            height={58}
          />
        </Link>
        <ul className='flex space-x-5 md:text-xl items-center'>
          <SearchBox placeholder='Search'></SearchBox>
          <h4 className='text-md text-gray-500 font-light'>|</h4>
          <NavbarLink href='/'>Home</NavbarLink>
          <NavbarLink href='/blogs'>Blogs</NavbarLink>
          <NavbarLink href='/projects'>Projects</NavbarLink>
          <NavbarLink href='/publications'>Publications</NavbarLink>
          <NavbarLink href='/members'>Members</NavbarLink>
          <h4 className='text-md text-gray-500 font-light'>|</h4>
          <Link href='https://github.com/tonkitcstu'>
            <Image
              src='/images/github.svg'
              alt='No Image'
              width={28}
              height={28}
            />
          </Link>
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;
