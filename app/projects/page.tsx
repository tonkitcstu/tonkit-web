import CustomPagination from '@/components/CustomPagination';
import ProjectPreviewCard, {
  Tag,
  Contributor,
  Collabolator,
} from '@/components/ProjectPreviewCard';
import NotFound from '@/components/NotFound';
import * as qs from 'qs';
import { toUpdateDateString } from '@/lib/utils';
import { Suspense } from 'react';
import Loading from '../blogs/loading';

async function getProjects(queryString: string, currentPage: number) {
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
        fields: ['name'],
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

  const url = new URL('/api/projects', process.env.BACKEND_URL);
  url.search = query;

  console.log(url.href);
  const res = await fetch(url.href, { next: { tags: ['project'] } });
  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }
  return res.json();
}

interface SearchParamsProps {
  searchParams?: {
    page?: string;
    query?: string;
  };
}

function projectPreviewCard(
  id: string,
  name: string,
  shortDescription: string,
  updatedDate: string,
  href: string,
  tags: Tag[],
  contributors: Contributor[],
  collabolators: Collabolator[]
) {
  return (
    <ProjectPreviewCard
      key={id}
      name={name}
      shortDescription={shortDescription}
      updatedDate={updatedDate}
      href={href}
      tags={tags}
      contributors={contributors}
      collabolators={collabolators}
    ></ProjectPreviewCard>
  );
}

const ProjectPage = async ({ searchParams }: Readonly<SearchParamsProps>) => {
  const query = searchParams?.query ?? '';
  const currentPage = Number(searchParams?.page) || 1;

  const { data, meta } = await getProjects(query, currentPage);

  const projectPreviewCards = [];
  for (let i = 0; i < data.length; i++) {
    const projectAttr = data[i].attributes;

    const id = data[i].id;
    const name = projectAttr.name;
    const shortDescription = projectAttr.shortDescription;
    const updatedDateString = toUpdateDateString(projectAttr.updatedAt);
    const href = '/projects/' + id;

    const tags: Tag[] = [];
    if (projectAttr.tags != null) {
      /* eslint-disable @typescript-eslint/no-explicit-any */
      projectAttr.tags.data.forEach((tag: any) => {
        const tagAttr = tag.attributes;
        tags.push({
          name: tagAttr.name,
        });
      });
    }

    const contributors: Contributor[] = [];
    if (projectAttr.contributors != null) {
      /* eslint-disable @typescript-eslint/no-explicit-any */
      projectAttr.contributors.data.forEach((contributor: any) => {
        const contributorAttr = contributor.attributes;
        contributors.push({
          firstName: contributorAttr.firstName,
          lastName: contributorAttr.lastName,
          profileImageSrc:
            process.env.BACKEND_URL +
            contributorAttr.profileImage.data.attributes.url,
          href: '/members/' + contributor.id,
        });
      });
    }
    const collabolators: Collabolator[] = [];

    projectPreviewCards.push(
      projectPreviewCard(
        id,
        name,
        shortDescription,
        updatedDateString,
        href,
        tags,
        contributors,
        collabolators
      )
    );
  }

  return (
    <div>
      <ul className='mx-10'>
        <Suspense fallback={<Loading />}>
          {projectPreviewCards.length > 0 ? (
            <>
              <h4 className='mb-3 text-4xl font-normal inline-block text-black'>
                Projects
              </h4>
              <p className='block mb-10 line-clamp-3 w-full text-xl text-black'>
                Welcome to the TONKIT Lab Blog! Our blog features the latest lab
                blogs, activities, and insightful posts written by our talented
                team.
              </p>
              <ul className='grid gap-3 md:gap-4 mb-20'>
                {projectPreviewCards}
              </ul>

              <div className='flex justify-center mb-20'>
                <CustomPagination
                  currentPage={meta.pagination.page}
                  pageCount={meta.pagination.pageCount}
                ></CustomPagination>
              </div>
            </>
          ) : (
            <div className='flex justify-center items-center h-dvh'>
              <NotFound shortDescription='Projects Not Found' />
            </div>
          )}
        </Suspense>
      </ul>
    </div>
  );
};

export default ProjectPage;
