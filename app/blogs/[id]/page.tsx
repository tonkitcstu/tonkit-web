import Head from 'next/head';
import {
  BlocksRenderer,
  type BlocksContent,
} from '@strapi/blocks-react-renderer';
import { getBlogs } from '@/utils/getBlogs';
import { toUpdateDateString } from '@/lib/utils';
import * as qs from 'qs';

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

function customQuery(id: string) {
  const query = qs.stringify({
    fields: ['name', 'shortDescription', 'content', 'updatedAt'],
    filters: {
      id: id,
    },
  });
  return query;
}

const Blog = async ({ params }: { params: { id: string } }) => {
  const { data } = await getBlogs(customQuery(params.id));
  const blogAttr = data[0].attributes;

  const content: BlocksContent = blogAttr.content;

  return (
    <div data-pagefind-body>
      <Head>
        <title>{blogAttr.name} </title>
        <meta
          name='title'
          property='og:title'
          content={blogAttr.shortDescription}
        />
      </Head>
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
