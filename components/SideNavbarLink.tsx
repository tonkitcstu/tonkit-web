'use client';

import Link from 'next/link';
import { useSelectedLayoutSegment } from 'next/navigation';

interface SideNavbarLinkProps extends React.PropsWithChildren {
  href: string;
}

function linkStyle(isActive: boolean) {
  const base = 'cursor-pointer rounded-md py-1 px-2 text-base';
  return isActive
    ? base.concat(' ', 'text-black-100 bg-blue')
    : base.concat(' ', 'text-black-700 hover:bg-blue hover:text-black-100');
}

const SideNavbarLink: React.FunctionComponent<SideNavbarLinkProps> = (
  props
) => {
  let selectedSegment = useSelectedLayoutSegment();

  if (selectedSegment == null) {
    selectedSegment = '/';
  } else {
    selectedSegment = '/' + selectedSegment;
  }

  const isActive = props.href === selectedSegment;
  return (
    <Link
      href={props.href}
      className={`flex w-full items-center py-2 text-lg font-normal ${linkStyle(
        isActive
      )}`}
      prefetch={false}
    >
      {props.children}
    </Link>
  );
};

export default SideNavbarLink;
