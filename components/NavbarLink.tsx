'use client'

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavbarLinkProps extends React.PropsWithChildren {
  href: string
}

function linkStyle(isActive: boolean) {
  const base = "text-xl cursor-pointer text-blue-900 decoration-amber-500 decoration-4"
  return (isActive) ?
    base.concat(" ", "underline") :
    base.concat(" ", "hover:underline")
}

const NavbarLink: React.FunctionComponent<NavbarLinkProps> = (props) => {
  return (
    <div>
      <Link href={props.href} className={linkStyle(props.href === usePathname())}>
        {props.children}
      </Link>
    </div>
  );
}

export default NavbarLink;
