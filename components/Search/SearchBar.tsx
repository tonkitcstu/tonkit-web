import { Dispatch, SetStateAction } from 'react';
import { Search } from 'lucide-react';
import * as qs from 'qs';
import { Result } from './SearchBox';
import { useDebouncedCallback } from 'use-debounce';
import { Blog, Project, Publication } from '../../strapi/response';
import { BlogAPI, ProjectAPI, PublicationAPI, find } from '../../strapi/api';

interface SearchBarProps {
  onResultsChange: Dispatch<SetStateAction<Result[]>>;
}

function blogQuery(queryString: string) {
  const query = qs.stringify({
    sort: ['updatedAt:desc'],
    fields: ['name', 'shortDescription', 'updatedAt'],
    filters: {
      $or: [
        { name: { $containsi: queryString } },
        { shortDescription: { $containsi: queryString } },
      ],
    },
  });
  return query;
}

const getBlogs = async (term: string, results: Result[]) => {
  const blogs = await find<Blog>({
    path: BlogAPI.path,
    queryString: blogQuery(term),
    tags: [BlogAPI.validateTag],
  });

  blogs.data?.forEach(function (blog: Blog) {
    results.push({
      name: blog.name,
      shortDescription: blog.shortDescription,
      href: '/blogs/' + blog.id,
      type: 'Blog',
    });
  });
};

function projectQuery(queryString: string) {
  const query = qs.stringify({
    sort: ['updatedAt:desc'],
    fields: ['name', 'shortDescription', 'updatedAt'],
    filters: {
      $or: [
        { name: { $containsi: queryString } },
        { shortDescription: { $containsi: queryString } },
      ],
    },
  });
  return query;
}

const getProjects = async (term: string, results: Result[]) => {
  const projects = await find<Project>({
    path: ProjectAPI.path,
    queryString: projectQuery(term),
    tags: [ProjectAPI.validateTag],
  });

  projects.data?.forEach(function (project: Project) {
    results.push({
      name: project.name,
      shortDescription: project.shortDescription,
      href: '/projects/' + project.id,
      type: 'Project',
    });
  });
};

function publicationQuery(queryString: string) {
  const query = qs.stringify({
    sort: ['updatedAt:desc'],
    fields: ['name', 'abstract', 'href', 'updatedAt'],
    filters: {
      $or: [
        { name: { $containsi: queryString } },
        { abstract: { $containsi: queryString } },
      ],
    },
  });
  return query;
}

const getPublications = async (term: string, results: Result[]) => {
  const publications = await find<Publication>({
    path: PublicationAPI.path,
    queryString: publicationQuery(term),
    tags: [PublicationAPI.validateTag],
  });

  publications.data?.forEach(function (publication: Publication) {
    results.push({
      name: publication.name,
      shortDescription: publication.abstract,
      href: publication.href,
      type: 'Publication',
    });
  });
};

const SearchBar: React.FunctionComponent<SearchBarProps> = (props) => {
  const handleSearch = useDebouncedCallback(async (term: string) => {
    const results: Result[] = [];

    await getBlogs(term, results);
    await getProjects(term, results);
    await getPublications(term, results);

    props.onResultsChange(results);
  }, 300);

  return (
    <div className='relative text-black-400 h-fit'>
      <Search className='absolute left-3 top-2 pointer-events-none w-4 h-5' />
      <input
        type='search'
        className='w-full h-9 ps-10 outline-none overflow-hidden rounded-md text-base focus:ring-blue-700 focus:border focus:border-blue-700 bg-[#e8e8e9]'
        placeholder='Search...'
        onChange={(e) => {
          handleSearch((e.target as HTMLInputElement).value);
        }}
      />
    </div>
  );
};

export default SearchBar;
