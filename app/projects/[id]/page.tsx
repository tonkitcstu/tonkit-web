import {
  BlocksRenderer,
  type BlocksContent,
} from '@strapi/blocks-react-renderer';
import * as qs from 'qs';
import { toUpdateDateString } from '@/lib/utils';
import { Project } from '../../../strapi/response';
import { ProjectAPI, find } from '../../../strapi/api';

export async function generateStaticParams() {
  const projects = await find<Project>({
    path: ProjectAPI.path,
    queryString: '',
    tags: [ProjectAPI.validateTag],
  });

  const projectIDs: { id: string }[] = [];
  projects.data?.map(function (project: Project) {
    projectIDs.push({
      id: project.id.toString(),
    });
  });
  return projectIDs;
}

function projectQuery(id: string) {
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

const ProjectPage = async ({ params }: { params: { id: string } }) => {
  const projects = await find<Project>({
    path: ProjectAPI.path,
    queryString: projectQuery(params.id),
    tags: [ProjectAPI.validateTag],
  });

  // TODO handle no content
  // But right now, strapi content field is mandatory.
  const project = projects.data![0];
  const content: BlocksContent = project.content;

  return (
    <div>
      <header className='mx-10 md:mx-0 max-w-[53rem]'>
        <h1 className='text-black text-4xl lg:text-6xl font-semibold mb-4'>
          {project.name}
        </h1>
        <div className='text-black-400 text-sm md:text-base font-normal mb-2 md:mb-4'>
          Published {toUpdateDateString(project.updatedAt ?? '')}
        </div>
      </header>
      <div className='prose prose-sm  md:prose-xl md:mx-auto mx-10 mb-20'>
        <hr className='bg-black-200' />
        <BlocksRenderer content={content} />
      </div>
    </div>
  );
};

export default ProjectPage;
