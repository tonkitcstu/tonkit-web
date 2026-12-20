import MemberCard from '@/components/MemberCard';
import EmptyState from '@/components/EmptyState';
import { ReactElement } from 'react';
import { getMembers, memberHref, MemberGroup } from '@/lib/content';

const SECTIONS: { group: MemberGroup; title: string }[] = [
  { group: 'professor', title: 'Professors' },
  { group: 'graduate_student', title: 'Graduate Students' },
  { group: 'undergraduate_student', title: 'Undergraduate Students' },
  { group: 'alumni', title: 'Alumni' },
];

function MemberSection({
  title,
  cards,
}: {
  title: string;
  cards: ReactElement[];
}) {
  if (cards.length === 0) return null;
  return (
    <div className='mb-14'>
      <h2 className='text-xl sm:text-[30px] font-bold text-[#101828] mb-5 sm:mb-8'>{title}</h2>
      <div className='grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6'>
        {cards}
      </div>
    </div>
  );
}

const MemberPage = () => {
  const members = getMembers().filter((m) => m.group);

  return (
    <div
      className='min-h-screen w-full'
      style={{
        background:
          'linear-gradient(122.47deg, #f9fafb 0%, #ffffff 50%, #eff6ff 100%)',
      }}
    >
      <div className='max-w-6xl mx-auto px-6 md:px-10 py-20'>
        <h1 className='text-3xl sm:text-4xl md:text-5xl font-bold text-[#101828] mb-3 sm:mb-4'>Our Members</h1>
        <p className='text-base sm:text-lg font-normal text-[#4a5565] mb-10 sm:mb-16'>
          This lab is operated by a team of passionate individuals who are
          dedicated and highly skilled in the field of computer science.
        </p>

        {members.length > 0 ? (
          SECTIONS.map(({ group, title }) => (
            <MemberSection
              key={group}
              title={title}
              cards={members
                .filter((m) => m.group === group)
                .map((member) => (
                  <MemberCard
                    key={member.slug}
                    firstName={member.firstName}
                    lastName={member.lastName}
                    profileImageSrc={member.image ?? ''}
                    role={member.role ?? ''}
                    href={memberHref(member.slug)}
                    email={member.email}
                    github={member.github}
                  />
                ))}
            />
          ))
        ) : (
          <EmptyState
            icon={<svg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'><path d='M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2'/><circle cx='9' cy='7' r='4'/><path d='M23 21v-2a4 4 0 0 0-3-3.87'/><path d='M16 3.13a4 4 0 0 1 0 7.75'/></svg>}
            title='No members yet'
            description='Lab members will appear here once their profiles are published.'
          />
        )}
      </div>
    </div>
  );
};

export default MemberPage;
