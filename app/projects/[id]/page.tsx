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
    <div>
      <header className='mx-10 md:mx-0 max-w-[50rem]'>
        <h1 className='text-black text-4xl lg:text-6xl font-semibold mb-4'>
          {projectAttr.name}
        </h1>
        <div className='text-black-400 text-sm md:text-base font-normal mb-2 md:mb-4'>
          Published {toUpdateDateString(projectAttr.updatedAt)}
        </div>
      </header>
      <div className='prose prose-sm  md:prose-xl md:mx-auto mx-10 mb-20'>
        <hr className='bg-black-200' />
        <BlocksRenderer content={content} />
      </div>
    </div>
  );
};

export default Project;
