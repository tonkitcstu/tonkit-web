import Pagination from '@/components/Pagination';
import SearchBox from '@/components/SearchBox';
import ProjectBox, { Project } from '@/components/ProjectBox';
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

const ProjectPage = async ({ searchParams }: Readonly<SearchParamsProps>) => {
  const query = searchParams?.query ?? '';
  const currentPage = Number(searchParams?.page) || 1;

  const { data, meta } = await getProjects(query, currentPage);

  const projects: Project[] = [];
  for (let i = 0; i < data.length; i++) {
    const projectAttr = data[i].attributes;

    const id = data[i].id;
    const name = projectAttr.name;
    const shortDescription = projectAttr.shortDescription;
    const updatedDateString = toUpdateDateString(projectAttr.updatedAt);
    const href = '/project/' + id;

    const project: Project = {
      id: id,
      name: name,
      shortDescription: shortDescription,
      updatedDateString: updatedDateString,
      href: href,
    };
    projects.push(project);
  }

  return (
    <div className=''>
      <div className='mb-20 flex justify-end'>
        <SearchBox placeholder='Search projects' width='40'></SearchBox>
      </div>
      <ul className='grid gap-3 md:gap-4 mb-20'>
        <ProjectBox projects={projects} />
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

export default ProjectPage;
