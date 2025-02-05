import CustomPagination from '@/components/CustomPagination';
import PublicationPreviewCard, {
  PubilcationAuthor,
} from '@/components/PublicationPreviewCard';
import NotFound from '@/components/NotFound';
import * as qs from 'qs';
import { ReactElement, Suspense } from 'react';
import Loader from '@/components/Loader';
import { Publication, PublicationAuthor } from '../../strapi/response';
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

  const publications = await find<Publication>({
    path: PublicationAPI.path,
    queryString: publicationQuery(query, currentPage),
    tags: [PublicationAPI.validateTag],
  });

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
    <div className='mx-7 max-w-[70rem]'>
      <Suspense fallback={<Loader />}>
        {publicationPreviewCards.length > 0 ? (
          <>
            <h1 className='mb-3 text-3xl md:text-4xl font-normal inline-block text-black'>
              Publications
            </h1>
            <p className='block mb-10 line-clamp-3 w-full text-md md:text-xl text-black'>
              Discover the latest research and findings from the TONKIT Lab. Our
              publications showcase innovative studies and contributions to the
              field, highlighting our commitment to advancing knowledge and
              technology.
            </p>
            <ul className='grid gap-3 md:gap-4 mb-20'>
              {publicationPreviewCards}
            </ul>

            <div className='flex justify-center mb-20'>
              {publications.meta ? (
                <CustomPagination
                  currentPage={publications.meta.pagination.page}
                  pageCount={publications.meta.pagination.pageCount}
                />
              ) : (
                <></>
              )}
            </div>
          </>
        ) : (
          <div className='flex justify-center items-center h-dvh'>
            <NotFound shortDescription='Publications Not Found' />
          </div>
        )}
      </Suspense>
    </div>
  );
};

export default PublicationPage;
