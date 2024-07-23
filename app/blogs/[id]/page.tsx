import Head from 'next/head';
import {
  BlocksRenderer,
  type BlocksContent,
} from '@strapi/blocks-react-renderer';
import CustomAvatar from '@/components/CustomAvatar';
import { getBlogs } from '@/utils/getBlogs';
import { toUpdateDateString } from '@/lib/utils';
import * as qs from 'qs';

export async function generateStaticParams() {
  const url = new URL('/api/blogs', process.env.BACKEND_URL);
  const blogs = await fetch(url.href, {
    next: { tags: ['blog'] },
  }).then((res) => res.json());

  /* eslint-disable @typescript-eslint/no-explicit-any */
  return blogs['data'].map((a: any) => ({
    id: a.id.toString(),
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

function customQuery(id: string) {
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
  const { data } = await getBlogs(customQuery(params.id));
  const blogAttr = data[0].attributes;
  const content: BlocksContent = blogAttr.content;

  const authors: React.ReactNode[] = [];
  if (blogAttr.authors != null) {
    /* eslint-disable @typescript-eslint/no-explicit-any */
    blogAttr.authors.data.forEach((author: any) => {
      const authorAttr = author.attributes;
      let profileImageSrc = '';
      if (authorAttr.profileImage) {
        profileImageSrc =
          process.env.BACKEND_URL + authorAttr.profileImage.data.attributes.url;
      }
      authors.push(
        authorAvatars(
          author.id,
          authorAttr.firstName,
          authorAttr.lastName,
          profileImageSrc,
          `/members/${author.id}/projects`
        )
      );
    });
  }

  return (
    <div>
      <header className='mx-10 md:mx-0 max-w-[50rem]'>
        <h1 className='text-black text-4xl lg:text-6xl font-semibold mb-4'>
          {blogAttr.name}
        </h1>
        {authors.length > 0 ? (
          <div className='text-black-700 text-base font-normal mb-4'>
            <div className='mb-2'>Authors</div>
            <div className='flex gap-1'>{authors}</div>
          </div>
        ) : (
          <></>
        )}
        <div className='text-black-400 text-sm md:text-base font-normal mb-2 md:mb-4'>
          Published {toUpdateDateString(blogAttr.updatedAt)}
        </div>
      </header>
      <div className='prose prose-sm md:prose-xl md:mx-auto mx-10 mb-20'>
        <hr className='bg-black-200' />
        <BlocksRenderer content={content} />
      </div>
    </div>
  );
};

export default Blog;
