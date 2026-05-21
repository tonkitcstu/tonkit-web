import CustomPagination from '@/components/CustomPagination';
import EmptyState from '@/components/EmptyState';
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

  const projectPreviewCards: ReactElement[] = [];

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
          {projectPreviewCards.length > 0 ? (
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16'>
              {projectPreviewCards}
            </div>
          ) : (
            <EmptyState
              icon={<svg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'><path d='M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z'/></svg>}
              title='No projects yet'
              description='Research projects will appear here once they are published.'
            />
          )}

          {/* Pagination */}
          {(projects.data?.length ?? 0) > 0 && projects.meta && (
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
