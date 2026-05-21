import {
  BlocksRenderer,
  type BlocksContent,
} from '@strapi/blocks-react-renderer';
import * as qs from 'qs';
import { toUpdateDateString } from '@/lib/utils';
import { Project, Member } from '../../../strapi/response';
import { ProjectAPI, find } from '../../../strapi/api';
import CustomAvatar from '@/components/CustomAvatar';
import EmptyState from '@/components/EmptyState';
import { ReactElement } from 'react';

const mockProject = {
  id: 1,
  name: 'Noise Map',
  updatedAt: '2025-02-19T00:00:00.000Z',
  contributors: [
    { id: 1, firstName: 'Alice', lastName: 'Smith', profileImage: null },
    { id: 2, firstName: 'Bob', lastName: 'Lee', profileImage: null },
    { id: 3, firstName: 'Carol', lastName: 'Chen', profileImage: null },
  ],
  content: [
    {
      type: 'heading',
      level: 2,
      children: [{ type: 'text', text: 'Project Overview' }],
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          text: 'Noise Map is a research project developing tools to create noise exposure contour data using IoT devices, mobile applications, and chatbots with geographic position overlay on a map.',
        },
      ],
    },
    {
      type: 'heading',
      level: 3,
      children: [{ type: 'text', text: 'Objectives' }],
    },
    {
      type: 'list',
      format: 'unordered',
      children: [
        { type: 'list-item', children: [{ type: 'text', text: 'Collect real-time noise data from IoT sensor nodes deployed across urban areas' }] },
        { type: 'list-item', children: [{ type: 'text', text: 'Generate noise exposure contour maps with geographic position overlay' }] },
        { type: 'list-item', children: [{ type: 'text', text: 'Provide a mobile application for community-based noise reporting' }] },
        { type: 'list-item', children: [{ type: 'text', text: 'Integrate chatbot interface for querying noise data by location' }] },
      ],
    },
    {
      type: 'heading',
      level: 3,
      children: [{ type: 'text', text: 'Methodology' }],
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          text: 'The system uses a network of low-cost IoT microphones to measure ambient sound levels at regular intervals. Data is transmitted to a cloud backend where it is processed and aggregated into contour maps using interpolation algorithms. The resulting maps are served via a web and mobile interface.',
        },
      ],
    },
  ] as BlocksContent,
};

export async function generateStaticParams() {
  try {
    const projects = await find<Project>({
      path: ProjectAPI.path,
      queryString: '',
      tags: [ProjectAPI.validateTag],
    });

    const projectIDs: { id: string }[] = [];
    projects.data?.map(function (project: Project) {
      projectIDs.push({ id: project.id.toString() });
    });
    return projectIDs;
  } catch {
    return [];
  }
}

function projectQuery(id: string) {
  const query = qs.stringify({
    fields: ['name', 'content', 'updatedAt'],
    populate: {
      contributors: {
        fields: ['firstName', 'lastName'],
        populate: { profileImage: { fields: ['url'] } },
      },
    },
    filters: {
      id: id,
    },
  });
  return query;
}

const ProjectPage = async ({ params }: { params: { id: string } }) => {
  let project: typeof mockProject | Project = mockProject;
  let strapiUp = false;

  try {
    const projects = await find<Project>({
      path: ProjectAPI.path,
      queryString: projectQuery(params.id),
      tags: [ProjectAPI.validateTag],
    });

    strapiUp = true;
    if ((projects.data?.length ?? 0) > 0) {
      project = projects.data![0];
    }
  } catch {
    // Strapi unavailable — show mock
  }

  if (strapiUp && project === mockProject) {
    return (
      <EmptyState
        icon={<svg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'><path d='M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z'/></svg>}
        title='Project not found'
        description='This project may have been removed or the link is incorrect.'
      />
    );
  }

  const content: BlocksContent = project.content;

  const contributors: ReactElement[] = [];
  if (project.contributors != null) {
    project.contributors.forEach((contributor) => {
      contributors.push(
        <CustomAvatar
          key={contributor.id}
          firstName={contributor.firstName}
          lastName={contributor.lastName}
          profileImageSrc={
            contributor.profileImage
              ? process.env.BACKEND_URL + (contributor.profileImage as Member['profileImage']).url
              : ''
          }
          href={`/members/${contributor.id}/projects`}
        />
      );
    });
  }

  return (
    <div>
      <header className='mx-10 md:mx-0 max-w-[53rem]'>
        <h1 className='text-black text-4xl lg:text-6xl font-semibold mb-4'>
          {project.name}
        </h1>
        <div className='text-black-400 text-sm md:text-base font-normal mb-2 md:mb-4'>
          Published {toUpdateDateString(project.updatedAt ?? '')}
        </div>
        {contributors.length > 0 && (
          <div className='text-black-700 text-base font-normal mb-4'>
            <div className='mb-2'>Contributors</div>
            <div className='flex gap-1'>{contributors}</div>
          </div>
        )}
      </header>
      <div className='prose prose-sm  md:prose-xl md:mx-auto mx-10 mb-20'>
        <hr className='bg-black-200' />
        <BlocksRenderer content={content} />
      </div>
    </div>
  );
};

export default ProjectPage;
