import CustomPagination from '@/components/CustomPagination';
import NotFound from '@/components/NotFound';
import BlogPreviewCard from '@/components/BlogPreviewCard';
import { toUpdateDateString } from '@/lib/utils';
import { ReactElement, Suspense } from 'react';
import Loader from '@/components/Loader';
import * as qs from 'qs';
import { find } from '../../strapi/api';
import { BlogAPI } from '../../strapi/api';
import { Blog } from '../../strapi/response';

function blogQuery(queryString: string, currentPage: number): string {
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
  return query;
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

  const blogs = await find<Blog>({
    path: BlogAPI.path,
    queryString: blogQuery(query, currentPage),
    tags: [BlogAPI.validateTag],
  });

  const blogPreviewCards: ReactElement[] = [];
  blogs.data?.forEach(function (blog) {
    blogPreviewCards.push(
      <BlogPreviewCard
        key={blog.id}
        name={blog.name}
        shortDescription={blog.shortDescription}
        imageSrc={
          blog.coverImage ? process.env.BACKEND_URL + blog.coverImage.url : ''
        }
        updatedDate={toUpdateDateString(blog.updatedAt ?? '')}
        href={'/blogs/' + blog.id}
      ></BlogPreviewCard>
    );
  });

  return (
    <>
      <div className='max-w-[20rem] md:max-w-[40rem] lg:max-w-[70rem]'>
        <Suspense fallback={<Loader />}>
          {blogPreviewCards.length > 0 ? (
            <>
              <h4 className='mb-3 text-4xl font-normal inline-block text-black'>
                Blogs
              </h4>
              <p className='block line-clamp-3 w-full text-md md:text-xl text-black'>
                Welcome to the TONKIT Lab Blog! Our blog features the latest lab
                blogs, activities, and insightful posts written by our talented
                team.
              </p>
              <div
                className={`grid grid-cols-1 gap-4 xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 my-10 box-border`}
              >
                {blogPreviewCards}
              </div>
              <div className='flex justify-center mb-20'>
                {blogs.meta ? (
                  <CustomPagination
                    currentPage={blogs.meta.pagination.page}
                    pageCount={blogs.meta.pagination.pageCount}
                  ></CustomPagination>
                ) : (
                  <></>
                )}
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
