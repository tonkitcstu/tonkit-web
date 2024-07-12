import {
  BlocksRenderer,
  type BlocksContent,
} from '@strapi/blocks-react-renderer';
import * as qs from 'qs';
import { toUpdateDateString } from '../../../utils/time';

export async function generateStaticParams() {
  const url = new URL('/api/blogs', process.env.BACKEND_URL);
  const blogs = await fetch(url.href, {
    next: { tags: ['blog'] },
  }).then((res) => res.json());

  /* eslint-disable @typescript-eslint/no-explicit-any */
  return blogs['data'].map((a: any) => ({
    id: a.id.toString(),
  }));
}

async function getBlogByID(id: string) {
  const query = qs.stringify({
    fields: ['name', 'content', 'updatedAt'],
    filters: {
      id: id,
    },
  });

  const url = new URL('/api/blogs', process.env.BACKEND_URL);
  url.search = query;

  const res = await fetch(url.href, { next: { tags: ['blog'] } });
  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }
  return res.json();
}

const Blog = async ({ params }: { params: { id: string } }) => {
  const { data } = await getBlogByID(params.id);
  const blogAttr = data[0].attributes;

  const content: BlocksContent = blogAttr.content;

  return (
    <div>
      <div className='prose prose-sm  md:prose-xl md:mx-auto mx-10 mb-20'>
        <h1 className='font-semibold'>{blogAttr.name}</h1>
        <h4 className='text-black-400 text-base font-normal'>
          Published {toUpdateDateString(blogAttr.updatedAt)}
        </h4>
        <hr className='bg-black-200' />
        <BlocksRenderer content={content} />
      </div>
    </div>
  );
};

export default Blog;
