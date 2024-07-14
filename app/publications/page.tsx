import * as qs from 'qs';
import { toUpdateDateString } from '../../utils/time';

async function getPublications(queryString: string, currentPage: number) {
  const pageSize = 8;
  const query = qs.stringify({
    sort: ['updatedAt:desc'],
    fields: ['name', 'href', 'updatedAt'],
    populate: {
      contributors: {
        fields: ['firstName', 'lastName'],
        populate: { profileIage: { fields: ['url'] } },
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

const PublicationPage = async ({
  searchParams,
}: Readonly<SearchParamsProps>) => {
  const query = searchParams?.query ?? '';
  const currentPage = Number(searchParams?.page) || 1;

  const { data, meta } = await getPublications(query, currentPage);

  // const publications: Publication[] = [];
  // for (let i = 0; i < data.length; i++) {
  //   const publicationAttr = data[i].attributes;

  //   const id = data[i].id;
  //   const name = publicationAttr.name;
  //   const abstract = publicationAttr.abstract;
  //   const updatedDateString = toUpdateDateString(publicationAttr.updatedAt);
  //   const href = publicationAttr.href;

  //   const publication: Publication = {
  //     id: id,
  //     name: name,
  //     abstract: abstract,
  //     updatedDateString: updatedDateString,
  //     href: href,
  //   };
  //   publications.push(publication);
  // }

  return (
    <div className=''>
      <ul className='grid gap-3 md:gap-4 mb-20'></ul>
    </div>
  );
};

export default PublicationPage;
