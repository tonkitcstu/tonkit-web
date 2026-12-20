import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CustomAvatar from '@/components/CustomAvatar';
import { MarkdownBody } from '@/components/Markdown';
import { toUpdateDateString } from '@/lib/utils';
import { getBlog, getBlogs, resolveMembers } from '@/lib/content';

type Params = { params: { slug: string } };

// Every blog page is generated at build time from content/blogs/*.md.
export const dynamicParams = false;

export function generateStaticParams() {
  return getBlogs().map((b) => ({ slug: b.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const blog = getBlog(params.slug);
  if (!blog) return {};
  return {
    title: `${blog.name} | Tonkit Lab`,
    description: blog.shortDescription,
  };
}

const BlogPage = ({ params }: Params) => {
  const blog = getBlog(params.slug);
  if (!blog) notFound();

  const authors = resolveMembers(blog.authors).map((author) => (
    <CustomAvatar
      key={author.slug}
      firstName={author.firstName}
      lastName={author.lastName}
      profileImageSrc={author.profileImageSrc}
      href={author.href}
    />
  ));

  return (
    <div>
      <header className='mx-10 md:mx-0 max-w-[53rem]'>
        <h1 className='text-black text-4xl lg:text-6xl font-semibold mb-4'>
          {blog.name}
        </h1>
        <div className='text-black-400 text-sm md:text-base font-normal mb-2 md:mb-4'>
          Published {toUpdateDateString(blog.date.toISOString())}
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
        <MarkdownBody>{blog.body}</MarkdownBody>
      </div>
    </div>
  );
};

export default BlogPage;
