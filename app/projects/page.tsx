import CustomPagination from '@/components/CustomPagination';
import ProjectPreviewCard, {
  Tag as CardTag,
  Contributor as CardContributor,
  Collaborator as CardCollaborator,
} from '@/components/ProjectPreviewCard';
import * as qs from 'qs';
import { toUpdateDateString } from '@/lib/utils';
import { ReactElement, Suspense } from 'react';
import Loader from '@/components/Loader';
import {
  Project,
  Tag as ProjectTag,
  Member as ProjectContributor,
  Collaborator as ProjectCollaborator,
} from '../../strapi/response';
import { ProjectAPI, find } from '../../strapi/api';

const mockProjects = [
  {
    id: 1,
    name: 'Noise Map',
    shortDescription:
      'Developing tools to create noise exposure contour data using IoT devices, mobile applications, and chatbots with geographic position overlay on a map.',
    updatedDate: '19 Feb 2025',
    href: '/projects/1',
    tags: [{ name: 'Internet of Things' }],
    contributors: [
      { firstName: 'Alice', lastName: 'Smith', profileImageSrc: '', href: '' },
      { firstName: 'Bob', lastName: 'Lee', profileImageSrc: '', href: '' },
      { firstName: 'Carol', lastName: 'Chen', profileImageSrc: '', href: '' },
    ],
    collaborators: [],
  },
  {
    id: 2,
    name: 'Aircraft Noise Calculator',
    shortDescription:
      'A calculation algorithm using machine learning for a single flyover aircraft noise event to determine cumulative aircraft noise levels.',
    updatedDate: '15 Feb 2025',
    href: '/projects/2',
    tags: [{ name: 'Machine Learning' }, { name: 'Data Science' }],
    contributors: [
      { firstName: 'David', lastName: 'Park', profileImageSrc: '', href: '' },
      { firstName: 'Eve', lastName: 'Wilson', profileImageSrc: '', href: '' },
    ],
    collaborators: [],
  },
  {
    id: 3,
    name: 'Smart City Traffic Analytics',
    shortDescription:
      'Real-time traffic monitoring and prediction system using IoT sensors and AI-powered analytics to optimize urban traffic flow and reduce congestion.',
    updatedDate: '10 Feb 2025',
    href: '/projects/3',
    tags: [{ name: 'IoT' }, { name: 'Artificial Intelligence' }],
    contributors: [
      { firstName: 'Frank', lastName: 'Brown', profileImageSrc: '', href: '' },
      { firstName: 'Grace', lastName: 'Kim', profileImageSrc: '', href: '' },
      { firstName: 'Henry', lastName: 'Tan', profileImageSrc: '', href: '' },
      { firstName: 'Iris', lastName: 'Wu', profileImageSrc: '', href: '' },
    ],
    collaborators: [],
  },
];

function projectQuery(queryString: string, currentPage: number) {
  const pageSize = 9;
  const query = qs.stringify({
    sort: ['updatedAt:desc'],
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
    filters: {
      $or: [{ name: { $containsi: queryString } }],
    },
    pagination: {
      pageSize: pageSize,
      page: currentPage,
    },
  });
  return query;
}

interface SearchParamsProps {
  searchParams?: {
    page?: string;
    query?: string;
  };
}

const ProjectPage = async ({ searchParams }: Readonly<SearchParamsProps>) => {
  const query = searchParams?.query ?? '';
  const currentPage = Number(searchParams?.page) || 1;

  let projects: Awaited<ReturnType<typeof find<Project>>> = {
    data: [],
    meta: undefined,
  };
  try {
    projects = await find<Project>({
      path: ProjectAPI.path,
      queryString: projectQuery(query, currentPage),
      tags: [ProjectAPI.validateTag],
    });
  } catch {
    // Strapi not available — mock data shown below
  }

  const hasStrapi = (projects.data?.length ?? 0) > 0;

  const projectPreviewCards: ReactElement[] = [];

  if (hasStrapi) {
    projects.data?.forEach(function (project) {
      const tags: CardTag[] = [];
      if (project.tags != null) {
        project.tags?.forEach((tag: ProjectTag) => {
          tags.push({ name: tag.name });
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
  } else {
    mockProjects.forEach((project) => {
      projectPreviewCards.push(
        <ProjectPreviewCard
          key={project.id}
          name={project.name}
          shortDescription={project.shortDescription}
          updatedDate={project.updatedDate}
          href={project.href}
          tags={project.tags}
          contributors={project.contributors}
          collaborators={project.collaborators}
        />
      );
    });
  }

  return (
    <div
      className='min-h-screen w-full'
      style={{
        background:
          'linear-gradient(130.94deg, #f9fafb 0%, #ffffff 50%, #eff6ff 100%)',
      }}
    >
      <div className='max-w-6xl mx-auto px-6 md:px-10 py-20'>
        <Suspense fallback={<Loader />}>
          {/* Page header */}
          <h1 className='text-5xl font-bold text-[#101828] mb-4'>Projects</h1>
          <p className='text-lg font-normal text-[#4a5565] mb-16'>
            Explore innovative research and development projects from TONKIT Lab.
          </p>

          {/* Grid */}
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16'>
            {projectPreviewCards}
          </div>

          {/* Pagination (only when using real Strapi data) */}
          {hasStrapi && projects.meta && (
            <div className='flex justify-center'>
              <CustomPagination
                currentPage={projects.meta.pagination.page}
                pageCount={projects.meta.pagination.pageCount}
              />
            </div>
          )}
        </Suspense>
      </div>
    </div>
  );
};

export default ProjectPage;
