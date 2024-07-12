import CustomPagination from '@/components/CustomPagination';
import NotFound from '@/components/NotFound';
import BlogBox, { Blog } from '@/components/BlogBox';
import { toUpdateDateString } from '../../utils/time';
import { Suspense } from 'react';
import Loading from './loading';
import * as qs from 'qs';

async function getBlogs(queryString: string, currentPage: number) {
  const pageSize = 8;
  const query = qs.stringify({
    sort: ['updatedAt:desc'],
    populate: '*',
    filters: {
      $or: [
        { name: { $containsi: queryString } },
        { shortDescription: { $containsi: queryString } },
      ],
    },
    pagination: {
      pageSize: pageSize,
      page: currentPage,
    },
  });

  const url = new URL('/api/blogs', process.env.BACKEND_URL);
  url.search = query;

  const res = await fetch(url.href, { next: { tags: ['blog'] } });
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

const BlogPage = async ({ searchParams }: Readonly<SearchParamsProps>) => {
  const query = searchParams?.query ?? '';
  const currentPage = Number(searchParams?.page) || 1;

  const { data, meta } = await getBlogs(query, currentPage);

  const blogs: Blog[] = [];
  for (let i = 0; i < data.length; i++) {
    const blogAttr = data[i].attributes;

    const id = data[i].id;
    const name = blogAttr.name;
    const shortDescription = blogAttr.shortDescription;
    const updatedDateString = toUpdateDateString(blogAttr.updatedAt);
    const href = '/blogs/' + id;

    let imageSrc = '';
    if (blogAttr.coverImage.data != null) {
      imageSrc =
        process.env.BACKEND_URL + blogAttr.coverImage.data.attributes.url;
    }

    const blog: Blog = {
      id: id,
      name: name,
      imageSrc: imageSrc,
      shortDescription: shortDescription,
      updatedDateString: updatedDateString,
      href: href,
    };
    blogs.push(blog);
  }

  return (
    <>
      <div className='lg:w-[80rem] md:w-[40rem] w-[20rem]'>
        <Suspense fallback={<Loading />}>
          {blogs.length > 0 ? (
            <>
              <h4 className='mb-3 text-4xl font-normal inline-block text-black'>
                Blogs
              </h4>
              <p className='block mb-10 line-clamp-3 w-full text-xl text-black'>
                Welcome to the TONKIT Lab Blog! Our blog features the latest lab
                blogs, activities, and insightful posts written by our talented
                team.
              </p>
              <div
                className={`grid grid-cols-1 gap-2 xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 md:gap-4 mb-20 box-border`}
              >
                <BlogBox blogs={blogs} />
              </div>
              <div className='flex justify-center mb-20'>
                <CustomPagination
                  currentPage={meta.pagination.page}
                  pageCount={meta.pagination.pageCount}
                ></CustomPagination>
              </div>
            </>
          ) : (
            <div className='flex justify-center items-center h-dvh'>
              <NotFound shortDescription='Blogs Not Found' />
            </div>
          )}
        </Suspense>
      </div>
    </>
  );
};

export default BlogPage;
