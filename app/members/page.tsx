import MemberCard from '@/components/MemberCard';
import EmptyState from '@/components/EmptyState';
import * as qs from 'qs';
import { MemberAPI, find } from '../../strapi/api';
import { Member } from '../../strapi/response';
import { ReactElement } from 'react';

const mockMembers = [
  { id: 1,  firstName: 'Wannida',   lastName: 'Putthividhya, Ph.D.',    profileImageSrc: '', role: 'Assistant Professor', group: 'professor'             as const },
  { id: 2,  firstName: 'Praepoom', lastName: 'Ratanajaroenpong, Ph.D.', profileImageSrc: '', role: 'Assistant Professor', group: 'professor'             as const },
  { id: 3,  firstName: 'Thapana',  lastName: 'Boonchoo, Ph.D.',         profileImageSrc: '', role: 'Assistant Professor', group: 'professor'             as const },
  { id: 4,  firstName: 'Peeraput', lastName: 'Padboonthorn',            profileImageSrc: '', role: 'PhD Student',         group: 'graduate_student'      as const },
  { id: 5,  firstName: 'Thithwan', lastName: 'Srivalikhanukit',         profileImageSrc: '', role: 'PhD Student',         group: 'graduate_student'      as const },
  { id: 6,  firstName: 'Supavit',  lastName: 'Tangpanithandee',         profileImageSrc: '', role: "Master's Student",    group: 'graduate_student'      as const },
  { id: 7,  firstName: 'Janunchai',lastName: 'Srisawat',                profileImageSrc: '', role: "Master's Student",    group: 'graduate_student'      as const },
  { id: 8,  firstName: 'Pannipa',  lastName: 'Srimona',                 profileImageSrc: '', role: "Master's Student",    group: 'graduate_student'      as const },
  { id: 9,  firstName: 'Danvaleeb',lastName: 'Aridsawai',               profileImageSrc: '', role: "Master's Student",    group: 'graduate_student'      as const },
  { id: 10, firstName: 'Chayanan', lastName: 'Kheerat',                 profileImageSrc: '', role: 'Senior',              group: 'undergraduate_student' as const },
  { id: 11, firstName: 'Winakom',  lastName: 'Pongpawat',               profileImageSrc: '', role: 'Senior',              group: 'undergraduate_student' as const },
  { id: 12, firstName: 'Prachon',  lastName: 'Kheesward',               profileImageSrc: '', role: 'Junior',              group: 'undergraduate_student' as const },
  { id: 13, firstName: 'Tanaspon', lastName: 'Techavanichkul',          profileImageSrc: '', role: 'Freshman',            group: 'undergraduate_student' as const },
  { id: 14, firstName: 'Suthida',  lastName: 'Sutima',                  profileImageSrc: '', role: 'Alumni',              group: 'alumni'                as const },
  { id: 15, firstName: 'Titaree',  lastName: 'Jumrungmeuam',            profileImageSrc: '', role: 'Alumni',              group: 'alumni'                as const },
  { id: 16, firstName: 'Krittika', lastName: 'Lertsawat',               profileImageSrc: '', role: 'Alumni',              group: 'alumni'                as const },
  { id: 17, firstName: 'Sutthida', lastName: 'Potimaknupong',           profileImageSrc: '', role: 'Alumni',              group: 'alumni'                as const },
];

function memberQuery() {
  const query = qs.stringify({
    fields: ['firstName', 'lastName', 'email', 'gitHub', 'updatedAt'],
    populate: {
      profileImage: { fields: 'url' },
      role: { fields: ['name', 'group', 'rank'] },
    },
    sort: ['role.rank'],
  });
  return query;
}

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

const MemberPage = async () => {
  const professors: ReactElement[] = [];
  const graduateStudents: ReactElement[] = [];
  const undergraduateStudents: ReactElement[] = [];
  const alumni: ReactElement[] = [];

  try {
    const members = await find<Member>({
      path: MemberAPI.path,
      queryString: memberQuery(),
      tags: [MemberAPI.validateTag],
    });

    members.data?.forEach(function (member: Member) {
      const card = (
        <MemberCard
          key={member.id}
          firstName={member.firstName}
          lastName={member.lastName}
          profileImageSrc={
            member.profileImage
              ? process.env.BACKEND_URL + member.profileImage.url
              : ''
          }
          role={member.role?.name ?? ''}
          href={`/members/${member.id}/projects`}
          email={member.email ?? undefined}
          github={member.gitHub ?? undefined}
        />
      );

      switch (member.role?.group) {
        case 'professor':
          professors.push(card);
          break;
        case 'graduate_student':
          graduateStudents.push(card);
          break;
        case 'undergraduate_student':
          undergraduateStudents.push(card);
          break;
        case 'alumni':
          alumni.push(card);
          break;
      }
    });
  } catch {
    // Strapi unavailable — use mock
  }

  if (professors.length + graduateStudents.length + undergraduateStudents.length + alumni.length === 0) {
    mockMembers.forEach((member) => {
      const card = (
        <MemberCard
          key={member.id}
          firstName={member.firstName}
          lastName={member.lastName}
          profileImageSrc={member.profileImageSrc}
          role={member.role}
          href={`/members/${member.id}/projects`}
        />
      );
      switch (member.group) {
        case 'professor':            professors.push(card); break;
        case 'graduate_student':     graduateStudents.push(card); break;
        case 'undergraduate_student':undergraduateStudents.push(card); break;
        case 'alumni':               alumni.push(card); break;
      }
    });
  }

  const totalMembers =
    professors.length +
    graduateStudents.length +
    undergraduateStudents.length +
    alumni.length;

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

        {totalMembers > 0 ? (
          <>
            <MemberSection title='Professors' cards={professors} />
            <MemberSection title='Graduate Students' cards={graduateStudents} />
            <MemberSection title='Undergraduate Students' cards={undergraduateStudents} />
            <MemberSection title='Alumni' cards={alumni} />
          </>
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
