import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';

import { withBasePath } from '@/lib/base-path';

/** URL of a list page: /projects for page 1, /projects/page/2/ after that. */
export function pageHref(route: string, page: number) {
  return page <= 1 ? `${route}/` : `${route}/page/${page}/`;
}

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
  /** List route, e.g. "/projects". */
  route: string;
}

function CustomPagination({
  currentPage,
  pageCount,
  route,
}: Readonly<CustomPaginationProps>) {
  // Pagination renders plain <a> tags, so the base path is added here.
  const createPageURL = (pageNumber: number) =>
    withBasePath(pageHref(route, Math.min(Math.max(1, pageNumber), pageCount)));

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
