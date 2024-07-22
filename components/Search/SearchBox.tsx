'use client';
import { useState } from 'react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import SearchBar from './SearchBar';
import SearchResult from './SearchResult';
import NoOPTSearchBar from './NoOPTSearchBar';

export interface Result {
  name: string;
  shortDescription: string;
  href: string;
  type: string;
}

const SearchBox = () => {
  const [results, setResults] = useState<Result[]>([]);
  const [open, setOpen] = useState(false);

  const handleClick = async () => {
    setResults([]);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger onClick={handleClick}>
        <div className='max-w-[10rem] lg:max-w-[30rem]'>
          <NoOPTSearchBar />
        </div>
      </DialogTrigger>
      <DialogContent className='flex flex-col gap-2 h-1/2 top-[30%]'>
        <div className='mt-5'>
          <SearchBar onResultsChange={setResults} />
        </div>
        <div className='mt-3 overflow-scroll'>
          <SearchResult onOpen={setOpen} results={results} />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SearchBox;
