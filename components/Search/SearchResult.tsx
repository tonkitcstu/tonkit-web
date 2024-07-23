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
                  <div className='hover:bg-gray-100'>
                    <p className='font-semibold hover:underline-offset-4'>
                      <a className='text-blue mr-2'>({r.type})</a>
                      <a className='hover:underline '>{r.name}</a>
                    </p>
                    <div className='font-light'>{r.shortDescription}</div>
                  </div>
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
