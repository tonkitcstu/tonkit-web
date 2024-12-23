import ProjectPreviewCard, {
  Tag as CardTag,
  Contributor as CardContributor,
  Collaborator as CardCollaborator,
} from '@/components/ProjectPreviewCard';
import NotFound from '@/components/NotFound';
import * as qs from 'qs';
import { toUpdateDateString } from '@/lib/utils';
import { ReactElement, Suspense } from 'react';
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

const ProjectPage = async ({ params }: { params: { id: string } }) => {
  const members = await find<Member>({
    path: MemberAPI.path,
    queryString: memberQuery(params.id),
    tags: [MemberAPI.validateTag],
  });

  if (members.data?.length === 0) {
    return <></>;
  }

  const projectPreviewCards: ReactElement[] = [];
  members.data![0].projects.forEach(function (project: Project) {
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
        <>
          <ul className='grid gap-3 md:gap-4 mb-20'>{projectPreviewCards}</ul>
        </>
      ) : (
        <></>
      )}
    </div>
  );
};

export default ProjectPage;
