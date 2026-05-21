import CustomPagination from '@/components/CustomPagination';
import PublicationPreviewCard, {
  PubilcationAuthor,
} from '@/components/PublicationPreviewCard';
import * as qs from 'qs';
import { ReactElement, Suspense } from 'react';
import Loader from '@/components/Loader';
import { Publication } from '../../strapi/response';
import { PublicationAPI, find } from '../../strapi/api';

const mockPublications = [
  {
    id: 1,
    name: 'Algorithm for Calculation of the Measured Single Fly-over Aircraft Noise',
    abstract: '',
    publishedIn: '2023',
    href: '#',
    authors: [
      { firstName: 'Krittika', lastName: 'Lertsawat', href: '' },
      { firstName: 'Thapana', lastName: 'Boonchoo', href: '' },
    ],
  },
  {
    id: 2,
    name: 'Analysis of the short-term noise situation around Bangkok International Airport prior to the second phase of airport expansion begins',
    abstract: '',
    publishedIn: 'Inter-noise 2023 At: Chiba, Japan',
    href: '#',
    authors: [
      { firstName: 'Krittika', lastName: 'Lertsawat', href: '' },
      { firstName: 'Alongkorn', lastName: 'Pimpin', href: '' },
      { firstName: 'Pornnapas', lastName: 'Huntrakool', href: '' },
    ],
  },
  {
    id: 3,
    name: 'Deep Learning Approaches for IoT-Based Smart Agriculture: A Comprehensive Review',
    abstract: '',
    publishedIn: 'IEEE Transactions on Agriculture Technology',
    href: '#',
    authors: [
      { firstName: 'John', lastName: 'Smith', href: '' },
      { firstName: 'Jane', lastName: 'Doe', href: '' },
      { firstName: 'Michael', lastName: 'Chen', href: '' },
    ],
  },
];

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

  const hasStrapi = (publications.data?.length ?? 0) > 0;

  const publicationPreviewCards: ReactElement[] = [];

  if (hasStrapi) {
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
  } else {
    mockPublications.forEach((publication) => {
      publicationPreviewCards.push(
        <PublicationPreviewCard
          key={publication.id}
          name={publication.name}
          abstract={publication.abstract}
          publishedIn={publication.publishedIn}
          href={publication.href}
          authors={publication.authors}
        />
      );
    });
  }

  return (
    <div
      className='min-h-screen w-full'
      style={{
        background:
          'linear-gradient(120.02deg, #f9fafb 0%, #ffffff 50%, #eff6ff 100%)',
      }}
    >
      <div className='max-w-5xl mx-auto px-6 md:px-10 py-20'>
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
          <ul className='divide-y divide-[#e5e7eb] mb-16'>
            {publicationPreviewCards}
          </ul>

          {/* Pagination (only when using real Strapi data) */}
          {hasStrapi && publications.meta && (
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
