import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { toUpdateDateString } from '@/lib/utils';
import CustomAvatar from '@/components/CustomAvatar';
import { MarkdownBody } from '@/components/Markdown';
import { getProject, getProjects, resolveMembers } from '@/lib/content';

type Params = { params: { slug: string } };

// Every project page is generated at build time from content/projects/*.md.
export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const project = getProject(params.slug);
  if (!project) return {};
  return {
    title: `${project.name} | Tonkit Lab`,
    description: project.shortDescription,
  };
}

const ProjectPage = ({ params }: Params) => {
  const project = getProject(params.slug);
  if (!project) notFound();

  const contributors = resolveMembers(project.contributors).map((c) => (
    <CustomAvatar
      key={c.slug}
      firstName={c.firstName}
      lastName={c.lastName}
      profileImageSrc={c.profileImageSrc}
      href={c.href}
    />
  ));

  return (
    <div>
      <header className='mx-10 md:mx-0 max-w-[53rem]'>
        <h1 className='text-black text-4xl lg:text-6xl font-semibold mb-4'>
          {project.name}
        </h1>
        <div className='text-black-400 text-sm md:text-base font-normal mb-2 md:mb-4'>
          Published {toUpdateDateString(project.date.toISOString())}
        </div>
        {contributors.length > 0 && (
          <div className='text-black-700 text-base font-normal mb-4'>
            <div className='mb-2'>Contributors</div>
            <div className='flex gap-1'>{contributors}</div>
          </div>
        )}
      </header>
      <div className='prose prose-sm  md:prose-xl md:mx-auto mx-10 mb-20'>
        <hr className='bg-black-200' />
        <MarkdownBody>{project.body}</MarkdownBody>
      </div>
    </div>
  );
};

export default ProjectPage;
