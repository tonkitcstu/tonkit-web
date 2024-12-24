import MemberCard from '@/components/MemberCard';
import * as qs from 'qs';
import { MemberAPI, find } from '../../strapi/api';
import { Member } from '../../strapi/response';
import { ReactElement } from 'react';

function memberQuery() {
  const query = qs.stringify({
    fields: ['firstName', 'lastName', 'updatedAt'],
    populate: {
      profileImage: { fields: 'url' },
      role: { fields: ['name', 'group', 'rank'] },
    },
    sort: ['role.rank'],
  });
  return query;
}

function memberSection(sectionName: string, members: React.ReactNode[]) {
  return (
    <>
      {members.length > 0 ? (
        <>
          <div className='block text-3xl font-light'>{sectionName}</div>
          <hr className='bg-black-200 my-5' />
          <ul
            className={`grid grid-cols-1 gap-5 xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 md:gap-10 mb-10`}
          >
            {members}
          </ul>
        </>
      ) : (
        <></>
      )}
    </>
  );
}

const MemberPage = async () => {
  const professors: ReactElement[] = [];
  const graduateStudents: ReactElement[] = [];
  const undergraduateStudents: ReactElement[] = [];
  const alumni: ReactElement[] = [];

  const members = await find<Member>({
    path: MemberAPI.path,
    queryString: memberQuery(),
    tags: [MemberAPI.validateTag],
  });

  members.data?.forEach(function (member: Member) {
    const memberCard: ReactElement = (
      <MemberCard
        key={member.id}
        firstName={member.firstName}
        lastName={member.lastName}
        profileImageSrc={
          member.profileImage
            ? process.env.BACKEND_URL + member.profileImage.url
            : ''
        }
        role={member.role?.name}
        href={`/members/${member.id}/projects`}
      ></MemberCard>
    );

    switch (member.role?.group) {
      case 'professor': {
        professors.push(memberCard);
        break;
      }
      case 'graduate_student': {
        graduateStudents.push(memberCard);
        break;
      }
      case 'undergraduate_student': {
        undergraduateStudents.push(memberCard);
        break;
      }
      case 'alumni': {
        alumni.push(memberCard);
        break;
      }
    }
  });

  return (
    <div className='max-w-[20rem] md:max-w-[40rem] lg:max-w-[70rem]'>
      <h1 className='mb-3 text-3xl md:text-4xl font-normal inline-block text-black'>
        Our Members
      </h1>
      <p className='block line-clamp-3 w-full text-md md:text-xl text-black'>
        This lab is operated by a team of passionate individuals who are
        dedicated and highly skilled in the field of computer science.
      </p>
      <div className='my-10'>
        {memberSection('Professors', professors)}
        {memberSection('Graduate Students', graduateStudents)}
        {memberSection('Undergraduate Students', undergraduateStudents)}
        {memberSection('Alumni', alumni)}
      </div>
    </div>
  );
};

export default MemberPage;
