'use client';

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';

import { usePathname, useSearchParams } from 'next/navigation';

interface CustomPaginationButtonProps {
  direction: 'left' | 'right';
  href: string;
  isDisabled: boolean;
}

const CustomPaginationButton: React.FunctionComponent<
  CustomPaginationButtonProps
> = (props) => {
  const isLeft = props.direction === 'left';
  const className = props.isDisabled
    ? 'bg-gray-200 hover:bg-gray-200 hover:text-white text-white pointer-events-none'
    : 'bg-blue text-white';

  return isLeft ? (
    <PaginationItem>
      <PaginationPrevious
        href={props.href}
        aria-disabled={props.isDisabled}
        tabIndex={props.isDisabled ? -1 : undefined}
        className={className}
      />
    </PaginationItem>
  ) : (
    <PaginationItem>
      <PaginationNext
        href={props.href}
        aria-disabled={props.isDisabled}
        tabIndex={props.isDisabled ? -1 : undefined}
        className={className}
      />
    </PaginationItem>
  );
};

interface CustomPaginationProps {
  currentPage: number;
  pageCount: number;
}

function CustomPagination({
  currentPage,
  pageCount,
}: Readonly<CustomPaginationProps>) {
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const createPageURL = (pageNumber: number | string) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', pageNumber.toString());
    return `${pathname}?${params.toString()}`;
  };

  const links = [];
  for (let p = 1; p <= pageCount; p++) {
    let className = '';
    if (p === currentPage) {
      className = 'bg-blue text-white';
    }

    if (p <= 3) {
      links.push(
        <PaginationItem>
          <PaginationLink href={createPageURL(p)} className={`${className}`}>
            {p}
          </PaginationLink>
        </PaginationItem>
      );
    } else {
      links.push(
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
      );
      break;
    }
  }

  return (
    <Pagination>
      <PaginationContent>
        <CustomPaginationButton
          direction='left'
          href={createPageURL(currentPage - 1)}
          isDisabled={currentPage <= 1}
        />
        {links}
        <CustomPaginationButton
          direction='right'
          href={createPageURL(currentPage + 1)}
          isDisabled={currentPage == pageCount}
        />
      </PaginationContent>
    </Pagination>
  );
}

export default CustomPagination;
