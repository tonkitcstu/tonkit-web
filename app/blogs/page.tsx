import CustomPagination from '@/components/CustomPagination';
import BlogPreviewCard from '@/components/BlogPreviewCard';
import EmptyState from '@/components/EmptyState';
import { toUpdateDateString } from '@/lib/utils';
import { Suspense } from 'react';
import Loader from '@/components/Loader';
import * as qs from 'qs';
import { find, BlogAPI } from '../../strapi/api';
import { Blog } from '../../strapi/response';


function blogQuery(queryString: string, currentPage: number): string {
  const pageSize = 9;
  const query = qs.stringify({
    sort: ['updatedAt:desc'],
    populate: '*',
    filters: {
      $or: [
        { name: { $containsi: queryString } },
        { shortDescription: { $containsi: queryString } },
      ],
    },
    pagination: { pageSize, page: currentPage },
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

  let blogs: Awaited<ReturnType<typeof find<Blog>>> = { data: [], meta: undefined };
  try {
    blogs = await find<Blog>({
      path: BlogAPI.path,
      queryString: blogQuery(query, currentPage),
      tags: [BlogAPI.validateTag],
    });
  } catch {
    // Strapi not available — mock data shown below
  }

  return (
    <div
      className='min-h-screen w-full'
      style={{
        background:
          'linear-gradient(125.39deg, #f9fafb 0%, #ffffff 50%, #eff6ff 100%)',
      }}
    >
      <div className='max-w-6xl mx-auto px-6 md:px-10 py-20'>
        <Suspense fallback={<Loader />}>
          {/* Page header */}
          <h1 className='text-5xl font-bold text-[#101828] mb-4'>Blogs</h1>
          <p className='text-lg font-normal text-[#4a5565] mb-16'>
            Discover the latest updates, research insights, and activities from
            TONKIT Lab.
          </p>

          {/* Grid */}
          {(blogs.data?.length ?? 0) > 0 ? (
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16'>
              {blogs.data?.map((blog: Blog) => (
                <BlogPreviewCard
                  key={blog.id}
                  name={blog.name}
                  shortDescription={blog.shortDescription}
                  imageSrc={
                    blog.coverImage
                      ? process.env.BACKEND_URL + blog.coverImage.url
                      : ''
                  }
                  updatedDate={toUpdateDateString(blog.updatedAt ?? '')}
                  href={'/blogs/' + blog.id}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={<svg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'><path d='M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z'/><polyline points='14 2 14 8 20 8'/><line x1='16' y1='13' x2='8' y2='13'/><line x1='16' y1='17' x2='8' y2='17'/><polyline points='10 9 9 9 8 9'/></svg>}
              title='No blogs yet'
              description='Check back soon — new posts from the lab are on their way.'
            />
          )}

          {/* Pagination */}
          {(blogs.data?.length ?? 0) > 0 && blogs.meta && (
            <div className='flex justify-center'>
              <CustomPagination
                currentPage={blogs.meta.pagination.page}
                pageCount={blogs.meta.pagination.pageCount}
              />
            </div>
          )}
        </Suspense>
      </div>
    </div>
  );
};

export default BlogPage;
