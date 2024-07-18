import { Dispatch, SetStateAction } from 'react';
import { Result } from './SearchBox';
import Link from 'next/link';

interface SearchResultProps {
  onOpen: Dispatch<SetStateAction<boolean>>;
  results: Result[];
}

const SearchResult: React.FunctionComponent<SearchResultProps> = (props) => {
  if (props.results.length == 0) {
    return (
      <div className='flex justify-center items-center text-blue'>
        No results
      </div>
    );
  }

  const handleClick = async () => {
    props.onOpen(false);
  };

  return (
    <div className='text-black'>
      <ul className='mt-3'>
        {props.results.map(function (r, i) {
          return (
            <li key={i}>
              <Link href={r.href} onClick={handleClick}>
                <div className='flex flex-col gap-1 text-md'>
                  <div className='flex font-semibold gap-2'>
                    <div className='text-blue'>({r.type})</div>
                    <div className='hover:underline hover:underline-offset-4 '>
                      {r.name}
                    </div>
                  </div>
                  <div className='font-light'>{r.shortDescription}</div>
                  <hr className='bg-black-200 mb-3' />
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default SearchResult;
