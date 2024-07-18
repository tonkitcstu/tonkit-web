import Head from 'next/head';
import {
  BlocksRenderer,
  type BlocksContent,
} from '@strapi/blocks-react-renderer';
import * as qs from 'qs';
import { toUpdateDateString } from '@/lib/utils';
import { getProjects } from '@/utils/getProjects';

export async function generateStaticParams() {
  const url = new URL('/api/projects', process.env.BACKEND_URL);
  const projects = await fetch(url.href, {
    next: { tags: ['project'] },
  }).then((res) => res.json());

  /* eslint-disable @typescript-eslint/no-explicit-any */
  return projects['data'].map((p: any) => ({
    id: p.id.toString(),
  }));
}

function customQuery(id: string) {
  const query = qs.stringify({
    fields: ['name', 'content', 'updatedAt'],
    populate: {
      contributors: {
        fields: ['firstName', 'lastName'],
      },
    },
    filters: {
      id: id,
    },
  });
  return query;
}

const Project = async ({ params }: { params: { id: string } }) => {
  const { data } = await getProjects(customQuery(params.id));
  const projectAttr = data[0].attributes;
  const content: BlocksContent = projectAttr.content;

  return (
    <>
      <Head>
        <title>{projectAttr.name}</title>
        <meta
          name='title'
          property='og:title'
          content={projectAttr.shortDescription}
        />
      </Head>
      <div className='prose prose-sm md:prose-xl md:mx-auto mx-10 mb-20'>
        <h1 className='font-semibold'>{projectAttr.name}</h1>
        <h4 className='text-black-400 text-md font-normal'>
          Published {toUpdateDateString(projectAttr.updatedAt)}
        </h4>
        <hr className='h-0.5 my-8 bg-black-200 border-0' />
        <BlocksRenderer content={content} />
      </div>
    </>
  );
};

export default Project;
