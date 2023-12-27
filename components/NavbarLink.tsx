'use client'

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavbarLinkProps extends React.PropsWithChildren {
  href: string
}

function linkStyle(isActive: boolean) {
  return "cursor-pointer"
}

const NavbarLink: React.FunctionComponent<NavbarLinkProps> = (props) => {
  return (
    <div>
      <Link href={props.href} className={linkStyle(props.href === usePathname())}>
        <h2 >{props.children}</h2>
      </Link>
    </div>
  );
}

export default NavbarLink;
