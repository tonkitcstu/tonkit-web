import { Dispatch, SetStateAction } from 'react';
import { Search } from 'lucide-react';
import * as qs from 'qs';
import { Result } from './SearchBox';
import { useDebouncedCallback } from 'use-debounce';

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
  const url = new URL('/blogs/api', process.env.NEXT_PUBLIC_TONKIT_URL);
  url.search = blogQuery(term);
  const res = await fetch(url.href, {
    method: 'POST',
  });
  const { data } = await res.json();
  for (let i = 0; i < data.length; i++) {
    const blogAttr = data[i].attributes;

    const name = blogAttr.name;
    const shortDescription = blogAttr.shortDescription;
    const href = '/blogs/' + data[i].id;
    results.push({
      name: name,
      shortDescription: shortDescription,
      href: href,
      type: 'Blog',
    });
  }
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
  const url = new URL('/projects/api', process.env.NEXT_PUBLIC_TONKIT_URL);
  url.search = projectQuery(term);
  const res = await fetch(url.href, {
    method: 'POST',
  });
  const { data } = await res.json();
  for (let i = 0; i < data.length; i++) {
    const projectAttr = data[i].attributes;

    const name = projectAttr.name;
    const shortDescription = projectAttr.shortDescription;
    const href = '/projects/' + data[i].id;
    results.push({
      name: name,
      shortDescription: shortDescription,
      href: href,
      type: 'Project',
    });
  }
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
  const url = new URL('/publications/api', process.env.NEXT_PUBLIC_TONKIT_URL);
  url.search = publicationQuery(term);
  const res = await fetch(url.href, {
    method: 'POST',
  });
  const { data } = await res.json();
  for (let i = 0; i < data.length; i++) {
    const publicationAttr = data[i].attributes;

    const name = publicationAttr.name;
    const abstract = publicationAttr.abstract;
    const href = publicationAttr.href;
    results.push({
      name: name,
      shortDescription: abstract,
      href: href,
      type: 'Publication',
    });
  }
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
