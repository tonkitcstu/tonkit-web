import { Suspense } from 'react';
import Loading from './loading';
import ActivityBox from '@/components/ActivityBox';

interface SearchParamsProps {
  searchParams?: {
    page?: string;
    query?: string;
  };
}

const Activity = async ({ searchParams }: Readonly<SearchParamsProps>) => {
  const query = searchParams?.query ?? '';
  const currentPage = Number(searchParams?.page) || 1;

  return (
    <div>
      <div className='mb-20'>
        <Suspense fallback={<Loading />}>
          <ActivityBox query={query} currentPage={currentPage} />
        </Suspense>
      </div>
    </div>
  );
};

export default Activity;
