'use client';

import { Dispatch, SetStateAction } from 'react';
import Link from 'next/link';
import { useSelectedLayoutSegment } from 'next/navigation';

interface SideNavbarLinkProps extends React.PropsWithChildren {
  onOpen: Dispatch<SetStateAction<boolean>>;
  href: string;
}

function linkStyle(isActive: boolean) {
  return isActive
    ? 'cursor-pointer text-base font-medium text-[#0092b8]'
    : 'cursor-pointer text-base font-normal text-[#4a5565] hover:text-[#0092b8]';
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

  const handleClick = async () => {
    props.onOpen(false);
  };

  return (
    <Link
      href={props.href}
      className={`flex w-full items-center py-2 text-lg font-normal ${linkStyle(
        isActive
      )}`}
      prefetch={false}
      onClick={handleClick}
    >
      {props.children}
    </Link>
  );
};

export default SideNavbarLink;
