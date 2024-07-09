import Pagination from '@/components/Pagination';
import SearchBox from '@/components/SearchBox';
import PaperBox, { Paper } from '@/components/PaperBox';
import * as qs from 'qs';
import { toUpdateDateString } from '../../utils/time';

async function getPapers(queryString: string, currentPage: number) {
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

  const url = new URL('/api/papers', process.env.BACKEND_URL);
  url.search = query;

  console.log(url.href);
  const res = await fetch(url.href, { next: { tags: ['paper'] } });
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

const PaperPage = async ({ searchParams }: Readonly<SearchParamsProps>) => {
  const query = searchParams?.query ?? '';
  const currentPage = Number(searchParams?.page) || 1;

  const { data, meta } = await getPapers(query, currentPage);

  const papers: Paper[] = [];
  for (let i = 0; i < data.length; i++) {
    const paperAttr = data[i].attributes;

    const id = data[i].id;
    const name = paperAttr.name;
    const abstract = paperAttr.abstract;
    const updatedDateString = toUpdateDateString(paperAttr.updatedAt);
    const href = paperAttr.href;

    const paper: Paper = {
      id: id,
      name: name,
      abstract: abstract,
      updatedDateString: updatedDateString,
      href: href,
    };
    papers.push(paper);
  }

  return (
    <div className=''>
      <div className='mb-20 flex justify-end'>
        <SearchBox placeholder='Search papers' width='40'></SearchBox>
      </div>
      <ul className='grid gap-3 md:gap-4 mb-20'>
        <PaperBox papers={papers} />
      </ul>
      <div className='flex justify-center  mb-20'>
        <Pagination
          currentPage={meta.pagination.page}
          pageCount={meta.pagination.pageCount}
        ></Pagination>
      </div>
    </div>
  );
};

export default PaperPage;
