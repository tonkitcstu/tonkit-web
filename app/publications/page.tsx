import CustomPagination from '@/components/CustomPagination';
import PublicationPreviewCard, {
  PubilcationAuthor,
} from '@/components/PublicationPreviewCard';
import NotFound from '@/components/NotFound';
import * as qs from 'qs';
import { Suspense } from 'react';
import Loader from '@/components/Loader';
import { getPublications } from '@/utils/getPublications';

function customQuery(queryString: string, currentPage: number) {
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

function publicationPreviewCard(
  id: string,
  name: string,
  abstract: string,
  publishedIn: string,
  href: string,
  authors: PubilcationAuthor[]
) {
  return (
    <PublicationPreviewCard
      key={id}
      name={name}
      abstract={abstract}
      publishedIn={publishedIn}
      href={href}
      authors={authors}
    ></PublicationPreviewCard>
  );
}

const PublicationPage = async ({
  searchParams,
}: Readonly<SearchParamsProps>) => {
  const query = searchParams?.query ?? '';
  const currentPage = Number(searchParams?.page) || 1;

  const { data, meta } = await getPublications(customQuery(query, currentPage));

  const publicationPreviewCards = [];
  for (let i = 0; i < data.length; i++) {
    const publicationAttr = data[i].attributes;

    const id = data[i].id;
    const name = publicationAttr.name;
    const abstract = publicationAttr.abstract;
    const href = publicationAttr.href;
    const publishedIn = publicationAttr.publishedIn;

    const authors: PubilcationAuthor[] = publicationAttr.authors.data.map(
      (author: any) => {
        const newAuthor: PubilcationAuthor = {
          firstName: author.attributes.firstName ?? '',
          lastName: author.attributes.lastName ?? '',
          href: author.attributes.href ?? '',
        };
        return newAuthor;
      }
    );

    publicationPreviewCards.push(
      publicationPreviewCard(id, name, abstract, publishedIn, href, authors)
    );
  }

  return (
    <div className='mx-7 max-w-[70rem]'>
      <Suspense fallback={<Loader />}>
        {publicationPreviewCards.length > 0 ? (
          <>
            <h1 className='mb-3 text-3xl md:text-4xl font-normal inline-block text-black'>
              Publications
            </h1>
            <p className='block mb-10 line-clamp-3 w-full text-md md:text-xl text-black'>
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
    </div>
  );
};

export default PublicationPage;
