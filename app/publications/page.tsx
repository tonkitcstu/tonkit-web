import CustomPagination from '@/components/CustomPagination';
import PublicationPreviewCard, {
  PubilcationAuthor,
} from '@/components/PublicationPreviewCard';
import EmptyState from '@/components/EmptyState';
import * as qs from 'qs';
import { ReactElement, Suspense } from 'react';
import Loader from '@/components/Loader';
import { Publication } from '../../strapi/response';
import { PublicationAPI, find } from '../../strapi/api';

function publicationQuery(queryString: string, currentPage: number) {
  const pageSize = 8;
  const query = qs.stringify({
    sort: ['updatedAt:desc'],
    fields: ['name', 'href', 'abstract', 'publishedIn'],
    filters: {
      $or: [
        { name: { $containsi: queryString } },
        { abstract: { $containsi: queryString } },
      ],
    },
    populate: {
      authors: { fields: ['firstName', 'lastName', 'href'] },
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

const PublicationPage = async ({
  searchParams,
}: Readonly<SearchParamsProps>) => {
  const query = searchParams?.query ?? '';
  const currentPage = Number(searchParams?.page) || 1;

  let publications: Awaited<ReturnType<typeof find<Publication>>> = {
    data: [],
    meta: undefined,
  };
  try {
    publications = await find<Publication>({
      path: PublicationAPI.path,
      queryString: publicationQuery(query, currentPage),
      tags: [PublicationAPI.validateTag],
    });
  } catch {
    // Strapi not available — mock data shown below
  }

  const publicationPreviewCards: ReactElement[] = [];

  publications.data?.forEach(function (publication: Publication) {
    const authors: PubilcationAuthor[] = [];
    publication.authors?.forEach(function (author: PubilcationAuthor) {
      authors.push({
        firstName: author.firstName ?? '',
        lastName: author.lastName ?? '',
        href: author.href ?? '',
      });
    });

    publicationPreviewCards.push(
      <PublicationPreviewCard
        key={publication.id}
        name={publication.name}
        abstract={publication.abstract}
        publishedIn={publication.publishedIn}
        href={publication.href}
        authors={authors}
      />
    );
  });

  return (
    <div
      className='min-h-screen w-full'
      style={{
        background:
          'linear-gradient(120.02deg, #f9fafb 0%, #ffffff 50%, #eff6ff 100%)',
      }}
    >
      <div className='max-w-6xl mx-auto px-6 md:px-10 py-20'>
        <Suspense fallback={<Loader />}>
          {/* Page header */}
          <h1 className='text-5xl font-bold text-[#101828] mb-4'>
            Publications
          </h1>
          <p className='text-lg font-normal text-[#4a5565] mb-16'>
            Explore our latest research and innovative contributions to
            advancing knowledge and technology.
          </p>

          {/* List */}
          {publicationPreviewCards.length > 0 ? (
            <ul className='divide-y divide-[#e5e7eb] mb-16'>
              {publicationPreviewCards}
            </ul>
          ) : (
            <EmptyState
              icon={<svg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'><path d='M4 19.5A2.5 2.5 0 0 1 6.5 17H20'/><path d='M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z'/></svg>}
              title='No publications yet'
              description='Research papers and articles will be listed here once available.'
            />
          )}

          {/* Pagination */}
          {(publications.data?.length ?? 0) > 0 && publications.meta && (
            <div className='flex justify-center'>
              <CustomPagination
                currentPage={publications.meta.pagination.page}
                pageCount={publications.meta.pagination.pageCount}
              />
            </div>
          )}
        </Suspense>
      </div>
    </div>
  );
};

export default PublicationPage;
