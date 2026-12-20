import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Mail, Github } from 'lucide-react';
import ProjectPreviewCard from '@/components/ProjectPreviewCard';
import PublicationPreviewCard from '@/components/PublicationPreviewCard';
import EmptyState from '@/components/EmptyState';
import Markdown from '@/components/Markdown';
import { toUpdateDateString } from '@/lib/utils';
import {
  getMember,
  getMembers,
  getProjectsByMember,
  getPublicationsByMember,
  toProjectCard,
} from '@/lib/content';

type Params = { params: { slug: string } };

// Every member page is generated at build time from content/members/*.md.
export const dynamicParams = false;

export function generateStaticParams() {
  return getMembers().map((m) => ({ slug: m.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const member = getMember(params.slug);
  if (!member) return {};
  return {
    title: `${member.firstName} ${member.lastName} | Tonkit Lab`,
    description: member.role ?? undefined,
  };
}

export default function MemberDetailPage({ params }: Params) {
  const member = getMember(params.slug);
  if (!member) notFound();

  const projectCards = getProjectsByMember(member.slug).map((project) => {
    const card = toProjectCard(project);
    return (
      <ProjectPreviewCard
        key={project.slug}
        {...card}
        updatedDate={toUpdateDateString(card.date.toISOString())}
      />
    );
  });

  const publicationCards = getPublicationsByMember(member.slug).map((pub) => (
    <PublicationPreviewCard
      key={pub.slug}
      name={pub.name}
      abstract={pub.body}
      publishedIn={pub.publishedIn ?? ''}
      href={pub.href ?? ''}
      authors={pub.authors.map((a) => ({
        firstName: a.firstName,
        lastName: a.lastName,
        href: a.href ?? '',
      }))}
    />
  ));

  return (
    <div
      className='min-h-screen w-full'
      style={{
        background: 'linear-gradient(122.47deg, #f9fafb 0%, #ffffff 50%, #eff6ff 100%)',
      }}
    >
      <div className='max-w-6xl mx-auto px-6 md:px-10 py-20'>
        {/* Profile hero */}
        <div className='flex flex-col items-center text-center mb-20'>
          <div className='relative w-40 h-40 rounded-full border-4 border-white shadow-lg overflow-hidden mb-6 shrink-0'>
            {member.image ? (
              <Image
                src={member.image}
                alt={`${member.firstName} ${member.lastName}`}
                fill
                className='object-cover object-top'
              />
            ) : (
              <div className='w-full h-full bg-gradient-to-br from-[#a2f4fd] to-[#8ec5ff] flex items-center justify-center'>
                <span className='text-white text-5xl font-bold select-none'>
                  {member.firstName[0]}
                </span>
              </div>
            )}
          </div>

          <h1 className='text-4xl font-bold text-[#101828] mb-1'>
            {member.firstName} {member.lastName}
          </h1>

          {member.role && (
            <p className='text-[#0092b8] font-semibold text-lg mb-5'>
              {member.role}
            </p>
          )}

          <div className='flex items-center gap-3 mb-10'>
            {member.email ? (
              <a
                href={`mailto:${member.email}`}
                className='w-10 h-10 rounded-full bg-white shadow-sm border border-[#f3f4f6] flex items-center justify-center hover:bg-[#ecfeff] hover:border-[#0092b8] transition-colors'
              >
                <Mail className='w-4 h-4 text-[#0092b8]' />
              </a>
            ) : (
              <span className='w-10 h-10 rounded-full bg-[#f9fafb] border border-[#f3f4f6] flex items-center justify-center'>
                <Mail className='w-4 h-4 text-[#d1d5db]' />
              </span>
            )}
            {member.github ? (
              <a
                href={member.github}
                target='_blank'
                rel='noopener noreferrer'
                className='w-10 h-10 rounded-full bg-white shadow-sm border border-[#f3f4f6] flex items-center justify-center hover:bg-[#ecfeff] hover:border-[#0092b8] transition-colors'
              >
                <Github className='w-4 h-4 text-[#0092b8]' />
              </a>
            ) : (
              <span className='w-10 h-10 rounded-full bg-[#f9fafb] border border-[#f3f4f6] flex items-center justify-center'>
                <Github className='w-4 h-4 text-[#d1d5db]' />
              </span>
            )}
          </div>

          {member.researchInterests.length > 0 && (
            <div className='max-w-2xl'>
              <p className='text-xs font-semibold text-[#9ca3af] uppercase tracking-widest mb-4'>
                Research Interests
              </p>
              <div className='flex flex-wrap justify-center gap-2'>
                {member.researchInterests.map((interest, i) => (
                  <span
                    key={i}
                    className='bg-[#ecfeff] text-[#0092b8] text-sm font-medium px-4 py-1.5 rounded-full'
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* About — the markdown body of the member file */}
        {member.body && (
          <div className='mb-20'>
            <h2 className='text-[30px] font-bold text-[#101828] mb-8'>About</h2>
            <div className='bg-white border border-[rgba(243,244,246,0.5)] rounded-2xl shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] p-6 sm:p-10'>
              <Markdown>{member.body}</Markdown>
            </div>
          </div>
        )}

        {/* Projects section */}
        <div className='mb-20'>
          <div className='flex items-baseline justify-between mb-8'>
            <h2 className='text-[30px] font-bold text-[#101828]'>Projects</h2>
            {projectCards.length > 0 && (
              <span className='text-sm text-[#6a7282]'>{projectCards.length} project{projectCards.length !== 1 ? 's' : ''}</span>
            )}
          </div>
          {projectCards.length > 0 ? (
            <>
              <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                {projectCards.slice(0, 6)}
              </div>
              {projectCards.length > 6 && (
                <p className='mt-6 text-sm font-semibold text-[#0092b8]'>
                  +{projectCards.length - 6} more project{projectCards.length - 6 !== 1 ? 's' : ''} not shown
                </p>
              )}
            </>
          ) : (
            <EmptyState
              icon={<svg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'><path d='M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z'/></svg>}
              title='No projects yet'
              description='Projects this member contributed to will appear here.'
            />
          )}
        </div>

        {/* Publications section */}
        <div className='mb-20'>
          <div className='flex items-baseline justify-between mb-8'>
            <h2 className='text-[30px] font-bold text-[#101828]'>Publications</h2>
            {publicationCards.length > 0 && (
              <span className='text-sm text-[#6a7282]'>{publicationCards.length} publication{publicationCards.length !== 1 ? 's' : ''}</span>
            )}
          </div>
          {publicationCards.length > 0 ? (
            <>
              <ul className='divide-y divide-[#e5e7eb]'>
                {publicationCards.slice(0, 5)}
              </ul>
              {publicationCards.length > 5 && (
                <p className='mt-6 text-sm font-semibold text-[#0092b8]'>
                  +{publicationCards.length - 5} more publication{publicationCards.length - 5 !== 1 ? 's' : ''} not shown
                </p>
              )}
            </>
          ) : (
            <EmptyState
              icon={<svg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'><path d='M4 19.5A2.5 2.5 0 0 1 6.5 17H20'/><path d='M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z'/></svg>}
              title='No publications yet'
              description='Publications this member authored will appear here.'
            />
          )}
        </div>
      </div>
    </div>
  );
}
