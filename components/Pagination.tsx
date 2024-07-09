'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';

interface PaginationButtonProps {
  direction: 'left' | 'right';
  href: string;
  isDisabled: boolean;
}

const PaginationButton: React.FunctionComponent<PaginationButtonProps> = (
  props
) => {
  const router = useRouter();
  const isLeft = props.direction === 'left';
  const disabledClassName = props.isDisabled
    ? 'opacity-50 cursor-not-allowed'
    : '';

  const leftArrowComponent = (
    <path
      stroke='currentColor'
      strokeLinecap='round'
      strokeLinejoin='round'
      strokeWidth='2'
      d='m15 19-7-7 7-7'
    />
  );
  const rightArrowComponent = (
    <path
      stroke='currentColor'
      strokeLinecap='round'
      strokeLinejoin='round'
      strokeWidth='2'
      d='m9 5 7 7-7 7'
    />
  );
  const arrowComponent = (
    <svg
      className='w-6 h-6 m-2'
      aria-hidden='true'
      xmlns='http://www.w3.org/2000/svg'
      width='24'
      height='24'
      fill='none'
      viewBox='0 0 24 24'
    >
      {isLeft ? leftArrowComponent : rightArrowComponent}
    </svg>
  );

  return (
    <div>
      <button
        className={`border-2 m-2 rounded-lg ${disabledClassName}`}
        onClick={() => router.push(props.href)}
        disabled={props.isDisabled}
        aria-disabled={props.isDisabled}
      >
        <div className=''>{arrowComponent}</div>
      </button>
    </div>
  );
};

interface PaginationProps {
  currentPage: number;
  pageCount: number;
}

function Pagination({ currentPage, pageCount }: Readonly<PaginationProps>) {
  const searchParams = useSearchParams();
  const { replace } = useRouter();
  const pathname = usePathname();

  const createPageURL = (pageNumber: number | string) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', pageNumber.toString());
    return `${pathname}?${params.toString()}`;
  };

  const handleInputEnter = (pageNumber: number | string) => {
    const url = createPageURL(pageNumber);
    replace(url);
  };

  return (
    <div className='flex items-center'>
      <PaginationButton
        direction='left'
        href={createPageURL(currentPage - 1)}
        isDisabled={currentPage <= 1}
      ></PaginationButton>
      <div className='border-2 rounded-lg mr-2 border-blue-800 hover:border-blue-600'>
        <input
          className='text-center m-2 w-6 h-6 text-blue-800 outline-none'
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              const pageNumber = (e.target as HTMLInputElement).value;
              handleInputEnter(pageNumber);
            }
          }}
          defaultValue={currentPage}
          min={1}
          max={pageCount}
        />
      </div>
      <div className=''>
        <h1 className='text-center text-xl'> of {pageCount}</h1>
      </div>
      <PaginationButton
        direction='right'
        href={createPageURL(currentPage + 1)}
        isDisabled={currentPage >= pageCount}
      ></PaginationButton>
    </div>
  );
}

export default Pagination;
