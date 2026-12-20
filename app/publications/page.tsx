import CustomPagination from '@/components/CustomPagination';
import PublicationPreviewCard from '@/components/PublicationPreviewCard';
import EmptyState from '@/components/EmptyState';
import { Suspense } from 'react';
import Loader from '@/components/Loader';
import { getPublications, paginate } from '@/lib/content';

const PAGE_SIZE = 8;

interface SearchParamsProps {
  searchParams?: {
    page?: string;
    query?: string;
  };
}

const PublicationPage = ({
  searchParams,
}: Readonly<SearchParamsProps>) => {
  const query = searchParams?.query ?? '';
  const currentPage = Number(searchParams?.page) || 1;

  const publications = paginate(getPublications(query), currentPage, PAGE_SIZE);

  const publicationPreviewCards = publications.items.map((publication) => (
    <PublicationPreviewCard
      key={publication.slug}
      name={publication.name}
      abstract={publication.body}
      publishedIn={publication.publishedIn ?? ''}
      href={publication.href ?? ''}
      authors={publication.authors.map((author) => ({
        firstName: author.firstName,
        lastName: author.lastName,
        href: author.href ?? '',
      }))}
    />
  ));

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
          {publications.items.length > 0 && (
            <div className='flex justify-center'>
              <CustomPagination
                currentPage={publications.page}
                pageCount={publications.pageCount}
              />
            </div>
          )}
        </Suspense>
      </div>
    </div>
  );
};

export default PublicationPage;
