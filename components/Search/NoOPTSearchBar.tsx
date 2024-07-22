import { Search } from 'lucide-react';

const NoOPTSearchBar: React.FunctionComponent = () => {
  return (
    <div className='relative'>
      <div className='md:hidden'>
        <Search className='w-6 h-8' />
      </div>
      <div className='hidden md:flex relative text-black-400 h-fit'>
        <Search className='absolute left-3 top-2 pointer-events-none w-4 h-5' />
        <input
          type='search'
          className='w-full h-9 ps-10 outline-none overflow-hidden rounded-md text-base focus:ring-blue-700 focus:border focus:border-blue-700 bg-[#e8e8e9]'
          placeholder='Search...'
        />
      </div>
    </div>
  );
};

export default NoOPTSearchBar;
