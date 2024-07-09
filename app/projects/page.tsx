import HorizontalPreviewCard from '@/components/HorizontalPreviewCard';
import Pagination from '@/components/Pagination';
import SearchBox from '@/components/SearchBox';
import * as qs from 'qs';
import { toUpdateDateString } from '../../utils/time';

async function getProjects(queryString: string, currentPage: number) {
  const pageSize = 8;
  const query = qs.stringify({
    sort: ['updatedAt:desc'],
    fields: ['name', 'shortDescription', 'updatedAt'],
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

const Project = async ({ searchParams }: Readonly<SearchParamsProps>) => {
  const query = searchParams?.query ?? '';
  const currentPage = Number(searchParams?.page) || 1;

  const { data, meta } = await getProjects(query, currentPage);
  const projects = data;

  const projectComponents = [];
  for (let i = 0; i < projects.length; i++) {
    const projectAttr = projects[i].attributes;

    const id = projects[i].id;
    const name = projectAttr.name;
    const shortDescription = projectAttr.shortDescription;
    const updatedDateString = toUpdateDateString(projectAttr.updatedAt);
    const href = '/projects/' + id;

    projectComponents.push(
      projectComponent(id, name, shortDescription, updatedDateString, href)
    );
  }

  return (
    <div className=''>
      <div className='mb-20 flex justify-end'>
        <SearchBox placeholder='Search projects' width='40'></SearchBox>
      </div>
      <ul className='grid gap-3 md:gap-4 mb-20'>{projectComponents}</ul>
      <div className='flex justify-center  mb-20'>
        <Pagination
          currentPage={meta.pagination.page}
          pageCount={meta.pagination.pageCount}
        ></Pagination>
      </div>
    </div>
  );
};

function projectComponent(
  id: string,
  name: string,
  shortDescription: string,
  updatedDate: string,
  href: string
) {
  return (
    <HorizontalPreviewCard
      key={id}
      name={name}
      shortDescription={shortDescription}
      updatedDate={updatedDate}
      href={href}
    ></HorizontalPreviewCard>
  );
}

export default Project;
