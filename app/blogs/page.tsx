import CustomPagination from '@/components/CustomPagination';
import BlogPreviewCard from '@/components/BlogPreviewCard';
import { toUpdateDateString } from '@/lib/utils';
import { Suspense } from 'react';
import Loader from '@/components/Loader';
import * as qs from 'qs';
import { find, BlogAPI } from '../../strapi/api';
import { Blog } from '../../strapi/response';

const mockBlogs = [
  {
    id: 1,
    name: 'Lab Meeting',
    shortDescription:
      "TONKIT Lab encourages lab students to present and update their research progress twice a month, fostering knowledge sharing across the team.",
    imageSrc: '',
    updatedDate: '19 Feb 2025',
    href: '/blogs/1',
  },
  {
    id: 2,
    name: 'IoT Workshop 2025',
    shortDescription:
      'Join us for an intensive hands-on workshop exploring the latest trends in Internet of Things and edge computing technologies.',
    imageSrc: '',
    updatedDate: '15 Feb 2025',
    href: '/blogs/2',
  },
  {
    id: 3,
    name: 'Research Collaboration Summit',
    shortDescription:
      'TONKIT Lab hosted international researchers for a collaborative summit on cloud networking and distributed systems.',
    imageSrc: '',
    updatedDate: '10 Feb 2025',
    href: '/blogs/3',
  },
];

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

  const hasStrapi = (blogs.data?.length ?? 0) > 0;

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
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16'>
            {hasStrapi
              ? blogs.data?.map((blog: Blog) => (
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
                ))
              : mockBlogs.map((blog) => (
                  <BlogPreviewCard
                    key={blog.id}
                    name={blog.name}
                    shortDescription={blog.shortDescription}
                    imageSrc={blog.imageSrc}
                    updatedDate={blog.updatedDate}
                    href={blog.href}
                  />
                ))}
          </div>

          {/* Pagination (only when using real Strapi data) */}
          {hasStrapi && blogs.meta && (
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
