import CustomPagination from '@/components/CustomPagination';
import ProjectPreviewCard, {
  Tag as CardTag,
  Contributor as CardContributor,
  Collaborator as CardCollaborator,
} from '@/components/ProjectPreviewCard';
import NotFound from '@/components/NotFound';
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
  const pageSize = 8;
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

  const projects = await find<Project>({
    path: ProjectAPI.path,
    queryString: projectQuery(query, currentPage),
    tags: [ProjectAPI.validateTag],
  });

  const projectPreviewCards: ReactElement[] = [];
  projects.data?.forEach(function (project) {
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
      <div className='mx-7 max-w-[70rem]'>
        <Suspense fallback={<Loader />}>
          {projectPreviewCards.length > 0 ? (
            <>
              <h1 className='mb-3 text-3xl md:text-4xl font-normal inline-block text-black'>
                Projects
              </h1>
              <p className='block mb-10 line-clamp-3 w-full text-md md:text-xl text-black'>
                Explore the innovative projects at TONKIT Lab. From cutting-edge
                developments to practical applications, our projects showcase
                our commitment to technological advancement and real-world
                impact.
              </p>
              <ul className='grid gap-3 md:gap-4 mb-20'>
                {projectPreviewCards}
              </ul>

              <div className='flex justify-center mb-20'>
                {projects.meta ? (
                  <CustomPagination
                    currentPage={projects.meta.pagination.page}
                    pageCount={projects.meta.pagination.pageCount}
                  />
                ) : (
                  <></>
                )}
              </div>
            </>
          ) : (
            <div className='flex justify-center items-center h-dvh'>
              <NotFound shortDescription='Projects Not Found' />
            </div>
          )}
        </Suspense>
      </div>
    </div>
  );
};

export default ProjectPage;
