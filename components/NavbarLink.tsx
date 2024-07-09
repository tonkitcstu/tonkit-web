'use client';

import Link from 'next/link';
import { useSelectedLayoutSegment } from 'next/navigation';

interface NavbarLinkProps extends React.PropsWithChildren {
  href: string;
}

function linkStyle(isActive: boolean) {
  const base = 'cursor-pointer rounded-md py-1 px-2 text-base';
  return isActive
    ? base.concat(' ', 'text-black-100 bg-blue')
    : base.concat(' ', 'text-black-700 hover:bg-blue hover:text-black-100');
}

const NavbarLink: React.FunctionComponent<NavbarLinkProps> = (props) => {
  let selectedSegment = useSelectedLayoutSegment();

  if (selectedSegment == null) {
    selectedSegment = '/';
  } else {
    selectedSegment = '/' + selectedSegment;
  }

  const isActive = props.href === selectedSegment;
  return (
    <div>
      <Link href={props.href} className={linkStyle(isActive)}>
        {props.children}
      </Link>
    </div>
  );
};

export default NavbarLink;
