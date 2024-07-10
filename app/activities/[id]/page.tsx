import {
  BlocksRenderer,
  type BlocksContent,
} from '@strapi/blocks-react-renderer';
import * as qs from 'qs';
import { toUpdateDateString } from '../../../utils/time';

export async function generateStaticParams() {
  const url = new URL('/api/activities', process.env.BACKEND_URL);
  const activities = await fetch(url.href, {
    next: { tags: ['activity'] },
  }).then((res) => res.json());

  /* eslint-disable @typescript-eslint/no-explicit-any */
  return activities['data'].map((a: any) => ({
    id: a.id.toString(),
  }));
}

async function getActivityByID(id: string) {
  const query = qs.stringify({
    fields: ['name', 'content', 'updatedAt'],
    filters: {
      id: id,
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

const Activity = async ({ params }: { params: { id: string } }) => {
  const { data } = await getActivityByID(params.id);
  const activityAttr = data[0].attributes;

  const content: BlocksContent = activityAttr.content;

  return (
    <div>
      <div className='prose prose-sm  md:prose-xl md:mx-auto mx-10 mb-20'>
        <h1 className='font-semibold'>{activityAttr.name}</h1>
        <h4 className='text-black-400 text-md font-normal'>
          Published {toUpdateDateString(activityAttr.updatedAt)}
        </h4>
        <hr className='h-0.5 my-8 bg-black-200 border-0' />
        <BlocksRenderer content={content} />
      </div>
    </div>
  );
};

export default Activity;
