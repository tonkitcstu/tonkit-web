import PreviewCard from '@/components/PreviewCard';
import Pagination from '@/components/Pagination';
import SearchBox from '@/components/SearchBox';
import * as qs from 'qs';
import { toUpdateDateString } from '../utils/time';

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

interface ActivityBoxProps {
  query: string;
  currentPage: number;
}

const ActivityBox = async ({
  query,
  currentPage,
}: Readonly<ActivityBoxProps>) => {
  const { data, meta } = await getActivities(query, currentPage);
  const activities = data;

  const activitieComponents = [];
  for (let i = 0; i < activities.length; i++) {
    const activityAttr = activities[i].attributes;

    const id = activities[i].id;
    const name = activityAttr.name;
    const shortDescription = activityAttr.shortDescription;
    const updatedDateString = toUpdateDateString(activityAttr.updatedAt);
    const href = '/activities/' + id;

    let imageSrc = '';
    if (activityAttr.coverImage.data != null) {
      imageSrc =
        process.env.BACKEND_URL + activityAttr.coverImage.data.attributes.url;
    }
    activitieComponents.push(
      activityComponent(
        id,
        name,
        shortDescription,
        imageSrc,
        updatedDateString,
        href
      )
    );
  }

  const activitiesBox = (
    <ul
      className={`grid grid-cols-1 gap-5 xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 md:gap-10`}
    >
      {activitieComponents.length > 0 ? (
        activitieComponents
      ) : (
        <div>activity not found</div>
      )}
    </ul>
  );

  return (
    <div>
      <div className='mb-20 flex justify-end'>
        <SearchBox placeholder='Search activities' width='80'></SearchBox>
      </div>
      <div className='mb-20'>{activitiesBox}</div>
      <div className='flex justify-center  mb-20'>
        <Pagination
          currentPage={meta.pagination.page}
          pageCount={meta.pagination.pageCount}
        ></Pagination>
      </div>
    </div>
  );
};

function activityComponent(
  id: string,
  name: string,
  shortDescription: string,
  imageSrc: string,
  updatedDate: string,
  href: string
) {
  return (
    <PreviewCard
      key={id}
      name={name}
      shortDescription={shortDescription}
      imageSrc={imageSrc}
      updatedDate={updatedDate}
      href={href}
    ></PreviewCard>
  );
}

export default ActivityBox;
