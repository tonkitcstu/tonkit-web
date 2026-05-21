import ProjectPreviewCard, {
  Tag as CardTag,
  Contributor as CardContributor,
  Collaborator as CardCollaborator,
} from '@/components/ProjectPreviewCard';
import EmptyState from '@/components/EmptyState';
import * as qs from 'qs';
import { toUpdateDateString } from '@/lib/utils';
import { ReactElement } from 'react';
import { MemberAPI, find } from '../../../../../strapi/api';
import {
  Project,
  Tag as ProjectTag,
  Member,
  Member as ProjectContributor,
  Collaborator as ProjectCollaborator,
} from '../../../../../strapi/response';

function memberQuery(memberID: string) {
  const query = qs.stringify({
    filters: {
      id: memberID,
    },
    fields: [],
    sort: ['updatedAt:desc'],
    populate: {
      projects: {
        fields: ['name', 'shortDescription', 'updatedAt'],
        populate: {
          contributors: {
            fields: ['firstName', 'lastName'],
            populate: { profileImage: { fields: ['url'] } },
          },
          collaborators: {
            fields: ['name', 'href'],
            populate: { profileImage: { fields: ['url'] } },
          },
          tags: {
            fields: ['name'],
          },
        },
      },
    },
  });
  return query;
}

const mockProjects: Project[] = [
  {
    id: 1,
    documentID: 'mock-1',
    name: 'Noise Map',
    shortDescription: 'Developing tools to create noise exposure contour data using IoT devices, mobile applications, and chatbots with geographic position overlay on a map.',
    updatedAt: '2025-02-19T00:00:00.000Z',
    tags: [{ id: 1, documentID: 't1', name: 'Internet of Things', projects: [] }],
    contributors: [],
    collaborators: [],
    content: [],
  },
  {
    id: 2,
    documentID: 'mock-2',
    name: 'Aircraft Noise Calculator',
    shortDescription: 'A calculation algorithm using machine learning for a single flyover aircraft noise event to determine cumulative aircraft noise levels.',
    updatedAt: '2025-02-15T00:00:00.000Z',
    tags: [{ id: 2, documentID: 't2', name: 'Machine Learning', projects: [] }],
    contributors: [],
    collaborators: [],
    content: [],
  },
];

const ProjectPage = async ({ params }: { params: { id: string } }) => {
  let projects: Project[] = mockProjects;

  try {
    const members = await find<Member>({
      path: MemberAPI.path,
      queryString: memberQuery(params.id),
      tags: [MemberAPI.validateTag],
    });

    if ((members.data?.length ?? 0) > 0 && members.data![0].projects?.length > 0) {
      projects = members.data![0].projects;
    }
  } catch {
    // Strapi unavailable — show mock
  }

  const projectPreviewCards: ReactElement[] = [];
  projects.forEach(function (project: Project) {
    const tags: CardTag[] = [];
    if (project.tags != null) {
      project.tags?.forEach((tag: ProjectTag) => {
        tags.push({
          name: tag.name,
        });
      });
    }

    const contributors: CardContributor[] = [];
    if (project.contributors != null) {
      project.contributors?.forEach((contributor: ProjectContributor) => {
        contributors.push({
          firstName: contributor.firstName,
          lastName: contributor.lastName,
          profileImageSrc: contributor.profileImage
            ? process.env.BACKEND_URL + contributor.profileImage.url
            : '',
          href: `/members/${contributor.id}/projects`,
        });
      });
    }

    const collaborators: CardCollaborator[] = [];
    if (project.collaborators != null) {
      project.collaborators?.forEach((collaborator: ProjectCollaborator) => {
        collaborators.push({
          name: collaborator.name,
          profileImageSrc: collaborator.profileImage
            ? process.env.BACKEND_URL + collaborator.profileImage.url
            : '',
          href: collaborator.href,
        });
      });
    }

    projectPreviewCards.push(
      <ProjectPreviewCard
        key={project.id}
        name={project.name}
        shortDescription={project.shortDescription}
        updatedDate={toUpdateDateString(project.updatedAt ?? '')}
        href={'/projects/' + project.id}
        tags={tags}
        contributors={contributors}
        collaborators={collaborators}
      />
    );
  });

  return (
    <div>
      {projectPreviewCards.length > 0 ? (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16'>
          {projectPreviewCards}
        </div>
      ) : (
        <EmptyState
          icon={<svg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'><path d='M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z'/></svg>}
          title='No projects yet'
          description='Projects this member contributed to will appear here.'
        />
      )}
    </div>
  );
};

export default ProjectPage;
