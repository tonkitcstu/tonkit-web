import Link from 'next/link';
import NavbarLink from './NavbarLink';
import Image from 'next/image';

const Navbar: React.FunctionComponent = () => {
  return (
    <nav className='top-0 py-2 md:px-20 mb-20 z-50 sticky bg-white backdrop-blur-lg bg-opacity-30'>
      <div className='flex justify-between'>
        <Link href='/'>
          <Image
            className=''
            src='/images/icon.svg'
            alt='No Image'
            width={59}
            height={48}
          />
        </Link>
        <ul className='flex items-center space-x-5 md:text-xl'>
          <NavbarLink href='/'>Home</NavbarLink>
          <NavbarLink href='/activities'>Activities</NavbarLink>
          <NavbarLink href='/projects'>Projects</NavbarLink>
          <NavbarLink href='/papers'>Papers</NavbarLink>
          <NavbarLink href='/members'>Members</NavbarLink>
          <h4 className='mt-0.5 text-md text-gray-500 font-light'>|</h4>
          <Link className='mt-0.5' href='https://github.com/tonkitcstu'>
            <Image
              src='/images/github.svg'
              alt='No Image'
              width={28}
              height={28}
            />
          </Link>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
