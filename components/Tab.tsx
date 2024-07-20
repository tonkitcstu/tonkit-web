'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

interface TabLinkProps extends React.PropsWithChildren {
  name: string;
  href: string;
}

function linkStyle(isActive: boolean) {
  return isActive
    ? 'text-blue border-blue border-b-2'
    : 'text-black-300 hover:border-black-300 hover:border-b-2';
}

const TabLink: React.FunctionComponent<TabLinkProps> = (props) => {
  const isActive = props.href === usePathname();
  return (
    <li className='me-2'>
      <Link
        href={props.href}
        className={`text-xl font-normal inline-block p-2 ${linkStyle(
          isActive
        )}`}
      >
        {props.name}
      </Link>
    </li>
  );
};

interface tabInfo {
  name: string;
  href: string;
}

interface TabProps extends React.PropsWithChildren {
  tabInfos: tabInfo[];
}

const Tab: React.FunctionComponent<TabProps> = (props) => {
  return (
    <nav>
      <ul className='flex border-b text-center w-full'>
        {props.tabInfos.map((tab, i) => {
          return <TabLink key={i} name={tab.name} href={tab.href}></TabLink>;
        })}
      </ul>
    </nav>
  );
};

export default Tab;
