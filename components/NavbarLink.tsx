'use client';

import Link from 'next/link';
import { useSelectedLayoutSegment } from 'next/navigation';

interface NavbarLinkProps extends React.PropsWithChildren {
  href: string;
}

function linkStyle(isActive: boolean) {
  return isActive
    ? 'cursor-pointer text-sm font-medium text-[#0092b8] border-b-2 border-[#00b8db] pb-0.5'
    : 'cursor-pointer text-sm font-normal text-[#4a5565] hover:text-[#0092b8] pb-0.5';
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
