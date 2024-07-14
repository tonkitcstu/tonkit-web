import CustomPagination from '@/components/CustomPagination';
import PublicationPreviewCard, {
  Tag,
  Contributor,
  Collabolator,
} from '@/components/PublicationPreviewCard';
import NotFound from '@/components/NotFound';
import * as qs from 'qs';
import { toUpdateDateString } from '@/lib/utils';
import { Suspense } from 'react';
import Loading from '../blogs/loading';

async function getPublications(queryString: string, currentPage: number) {
  const pageSize = 8;
  const query = qs.stringify({
    sort: ['updatedAt:desc'],
    fields: ['name', 'href', 'updatedAt'],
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

  const url = new URL('/api/publications', process.env.BACKEND_URL);
  url.search = query;

  console.log(url.href);
  const res = await fetch(url.href, { next: { tags: ['publication'] } });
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

function publicationPreviewCard(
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
    <PublicationPreviewCard
      key={id}
      name={name}
      shortDescription={shortDescription}
      updatedDate={updatedDate}
      href={href}
      tags={tags}
      contributors={contributors}
      collabolators={collabolators}
    ></PublicationPreviewCard>
  );
}

const PublicationPage = async ({
  searchParams,
}: Readonly<SearchParamsProps>) => {
  const query = searchParams?.query ?? '';
  const currentPage = Number(searchParams?.page) || 1;

  const { data, meta } = await getPublications(query, currentPage);

  const publicationPreviewCards = [];
  for (let i = 0; i < data.length; i++) {
    const publicationAttr = data[i].attributes;

    const id = data[i].id;
    const name = publicationAttr.name;
    const shortDescription = publicationAttr.shortDescription;
    const updatedDateString = toUpdateDateString(publicationAttr.updatedAt);
    const href = '/publications/' + id;

    const tags: Tag[] = [];
    if (publicationAttr.tags != null) {
      /* eslint-disable @typescript-eslint/no-explicit-any */
      publicationAttr.tags.data.forEach((tag: any) => {
        const tagAttr = tag.attributes;
        tags.push({
          name: tagAttr.name,
        });
      });
    }

    const contributors: Contributor[] = [];
    if (publicationAttr.contributors != null) {
      /* eslint-disable @typescript-eslint/no-explicit-any */
      publicationAttr.contributors.data.forEach((contributor: any) => {
        const contributorAttr = contributor.attributes;
        contributors.push({
          firstName: contributorAttr.firstName,
          lastName: contributorAttr.lastName,
          profileImageSrc:
            process.env.BACKEND_URL +
            contributorAttr.profileImage.data.attributes.url,
        });
      });
    }
    const collabolators: Collabolator[] = [];

    publicationPreviewCards.push(
      publicationPreviewCard(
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
          {publicationPreviewCards.length > 0 ? (
            <>
              <h4 className='mb-3 text-4xl font-normal inline-block text-black'>
                Publications
              </h4>
              <p className='block mb-10 line-clamp-3 w-full text-xl text-black'>
                Welcome to the TONKIT Lab Blog! Our blog features the latest lab
                blogs, activities, and insightful posts written by our talented
                team.
              </p>
              <ul className='grid gap-3 md:gap-4 mb-20'>
                {publicationPreviewCards}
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
              <NotFound shortDescription='Publications Not Found' />
            </div>
          )}
        </Suspense>
      </ul>
    </div>
  );
};

export default PublicationPage;
