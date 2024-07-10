import Pagination from '@/components/Pagination';
import SearchBox from '@/components/SearchBox';
import ActivityBox, { Activity } from '@/components/ActivityBox';
import { toUpdateDateString } from '../../utils/time';
import { Suspense } from 'react';
import Loading from './loading';
import * as qs from 'qs';

async function getActivities(queryString: string, currentPage: number) {
  const pageSize = 12;
  const query = qs.stringify({
    sort: ['updatedAt:desc'],
    populate: '*',
    filters: {
      $or: [
        { name: { $containsi: queryString } },
        { shortDescription: { $containsi: queryString } },
      ],
    },
    pagination: {
      pageSize: pageSize,
      page: currentPage,
    },
  });

  const url = new URL('/api/activities', process.env.BACKEND_URL);
  url.search = query;

  const res = await fetch(url.href, { next: { tags: ['activity'] } });
  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }
  return res.json();
}

interface SearchParamsProps {
  searchParams?: {
    page?: string;
    query?: string;
  };
}

const ActivityPage = async ({ searchParams }: Readonly<SearchParamsProps>) => {
  const query = searchParams?.query ?? '';
  const currentPage = Number(searchParams?.page) || 1;

  const { data, meta } = await getActivities(query, currentPage);

  const activities: Activity[] = [];
  for (let i = 0; i < data.length; i++) {
    const activityAttr = data[i].attributes;

    const id = data[i].id;
    const name = activityAttr.name;
    const shortDescription = activityAttr.shortDescription;
    const updatedDateString = toUpdateDateString(activityAttr.updatedAt);
    const href = '/activities/' + id;

    let imageSrc = '';
    if (activityAttr.coverImage.data != null) {
      imageSrc =
        process.env.BACKEND_URL + activityAttr.coverImage.data.attributes.url;
    }

    const activity: Activity = {
      id: id,
      name: name,
      imageSrc: imageSrc,
      shortDescription: shortDescription,
      updatedDateString: updatedDateString,
      href: href,
    };
    activities.push(activity);
  }

  return (
    <>
      <div className='size-full mb-20'>
        <Suspense fallback={<Loading />}>
          <div className='mb-8 flex justify-end'>
            <SearchBox placeholder='Search activities' width='80'></SearchBox>
          </div>
          <div
            className={`grid grid-cols-1 gap-5 xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 md:gap-10 mb-20`}
          >
            <ActivityBox activities={activities} />
          </div>
          <div className='flex justify-center mb-20'>
            <Pagination
              currentPage={meta.pagination.page}
              pageCount={meta.pagination.pageCount}
            ></Pagination>
          </div>
        </Suspense>
      </div>
    </>
  );
};

export default ActivityPage;
