import {
  BlocksRenderer,
  type BlocksContent,
} from '@strapi/blocks-react-renderer';
import CustomAvatar from '@/components/CustomAvatar';
import EmptyState from '@/components/EmptyState';
import { toUpdateDateString } from '@/lib/utils';
import * as qs from 'qs';
import { find, BlogAPI } from '../../../strapi/api';
import { Blog, Member } from '../../../strapi/response';
import { ReactElement } from 'react';

const mockBlog = {
  id: 1,
  name: 'Lab Meeting',
  shortDescription:
    'TONKIT Lab encourages lab students to present and update their research progress twice a month, fostering knowledge sharing across the team.',
  updatedAt: '2025-02-19T00:00:00.000Z',
  authors: [
    { id: 1, firstName: 'Wannida', lastName: 'Putthividhya', profileImage: null },
  ],
  content: [
    {
      type: 'heading',
      level: 2,
      children: [{ type: 'text', text: 'About Our Lab Meetings' }],
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          text: 'TONKIT Lab holds regular bi-monthly meetings where students present their ongoing research. These sessions are designed to promote transparency, peer feedback, and cross-disciplinary collaboration within the lab.',
        },
      ],
    },
    {
      type: 'heading',
      level: 3,
      children: [{ type: 'text', text: 'What to Expect' }],
    },
    {
      type: 'list',
      format: 'unordered',
      children: [
        { type: 'list-item', children: [{ type: 'text', text: 'Progress updates from each active research project' }] },
        { type: 'list-item', children: [{ type: 'text', text: 'Open Q&A and peer review sessions' }] },
        { type: 'list-item', children: [{ type: 'text', text: 'Guest presentations from collaborating institutions' }] },
        { type: 'list-item', children: [{ type: 'text', text: 'Planning for upcoming conference submissions' }] },
      ],
    },
    {
      type: 'paragraph',
      children: [
        {
          type: 'text',
          text: 'All lab members are encouraged to attend and participate actively. Meetings are scheduled on the first and third Wednesday of each month at 2:00 PM.',
        },
      ],
    },
  ] as BlocksContent,
};

export async function generateStaticParams() {
  try {
    const blogs = await find<Blog>({
      path: BlogAPI.path,
      queryString: '',
      tags: [BlogAPI.validateTag],
    });

    const blogIDs: { id: string }[] = [];
    blogs.data?.map(function (blog: Blog) {
      blogIDs.push({ id: blog.id.toString() });
    });
    return blogIDs;
  } catch {
    return [];
  }
}

function blogQuery(id: string) {
  const query = qs.stringify({
    fields: ['name', 'shortDescription', 'content', 'updatedAt'],
    filters: {
      id: id,
    },
    populate: {
      authors: {
        fields: ['firstName', 'lastName'],
        populate: { profileImage: { fields: ['url'] } },
      },
    },
  });
  return query;
}

const BlogPage = async ({ params }: { params: { id: string } }) => {
  let blog: typeof mockBlog | Blog = mockBlog;
  let strapiUp = false;

  try {
    const blogs = await find<Blog>({
      path: BlogAPI.path,
      queryString: blogQuery(params.id),
      tags: [BlogAPI.validateTag],
    });

    strapiUp = true;
    if ((blogs.data?.length ?? 0) > 0) {
      blog = blogs.data![0];
    }
  } catch {
    // Strapi unavailable — show mock
  }

  if (strapiUp && blog === mockBlog) {
    return (
      <EmptyState
        icon={<svg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'><path d='M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z'/><polyline points='14 2 14 8 20 8'/><line x1='16' y1='13' x2='8' y2='13'/><line x1='16' y1='17' x2='8' y2='17'/></svg>}
        title='Blog not found'
        description='This post may have been removed or the link is incorrect.'
      />
    );
  }

  const content: BlocksContent = blog.content;

  const authors: ReactElement[] = [];
  if (blog.authors != null) {
    blog.authors?.forEach((author) => {
      authors.push(
        <CustomAvatar
          key={author.id}
          firstName={author.firstName}
          lastName={author.lastName}
          profileImageSrc={
            author.profileImage
              ? process.env.BACKEND_URL + author.profileImage.url
              : ''
          }
          href={`/members/${author.id}/projects`}
        />
      );
    });
  }

  return (
    <div>
      <header className='mx-10 md:mx-0 max-w-[53rem]'>
        <h1 className='text-black text-4xl lg:text-6xl font-semibold mb-4'>
          {blog.name}
        </h1>
        <div className='text-black-400 text-sm md:text-base font-normal mb-2 md:mb-4'>
          Published {toUpdateDateString(blog.updatedAt ?? '')}
        </div>
        {authors.length > 0 ? (
          <div className='text-black-700 text-base font-normal mb-4'>
            <div className='mb-2'>Authors</div>
            <div className='flex gap-1'>{authors}</div>
          </div>
        ) : (
          <></>
        )}
      </header>
      <div className='prose prose-sm md:prose-xl md:mx-auto mx-10 mb-20'>
        <hr className='bg-black-200' />
        <BlocksRenderer content={content} />
      </div>
    </div>
  );
};

export default BlogPage;
