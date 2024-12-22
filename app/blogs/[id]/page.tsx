import {
  BlocksRenderer,
  type BlocksContent,
} from '@strapi/blocks-react-renderer';
import CustomAvatar from '@/components/CustomAvatar';
import { toUpdateDateString } from '@/lib/utils';
import * as qs from 'qs';
import { find } from '../../../strapi/api';
import { BlogAPI } from '../../../strapi/api';
import { Author, Blog, Member, StrapiData } from '../../../strapi/response';
import { ReactElement } from 'react';

export async function generateStaticParams() {
  const blogs = await find<Blog>({
    path: BlogAPI.path,
    queryString: '',
    tags: [BlogAPI.validateTag],
  });

  return blogs.data?.map((blog: Blog) => ({
    id: blog.id.toString(),
  }));
}

function authorAvatars(
  id: string,
  firstName: string,
  lastName: string,
  profileImageSrc: string,
  href: string
) {
  return (
    <CustomAvatar
      key={id}
      firstName={firstName}
      lastName={lastName}
      profileImageSrc={profileImageSrc}
      href={href}
    />
  );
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

const Blog = async ({ params }: { params: { id: string } }) => {
  const blogs = await find<Blog>({
    path: BlogAPI.path,
    queryString: blogQuery(params.id),
    tags: [BlogAPI.validateTag],
  });

  // TODO handle no content
  // But right now, strapi content field is mandatory.
  const blog = blogs.data[0];
  const content: BlocksContent = blog.content;

  const authors: ReactElement[] = [];
  if (blog.authors != null) {
    blog.authors.data?.forEach((author: Member) => {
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

export default Blog;
