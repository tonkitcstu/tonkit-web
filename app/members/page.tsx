import MemberCard from '@/components/MemberCard';
import * as qs from 'qs';
import { getMembers } from '../utils';

function customQuery() {
  const query = qs.stringify({
    fields: ['firstName', 'lastName', 'updatedAt'],
    populate: {
      profileImage: { fields: 'url' },
      role: { fields: ['name', 'group', 'priority'] },
    },
    sort: ['role.priority'],
  });
  return query;
}

function memberCard(
  id: string,
  firstName: string,
  lastName: string,
  profileImageSrc: string,
  role: string,
  href: string
) {
  return (
    <MemberCard
      key={id}
      firstName={firstName}
      lastName={lastName}
      profileImageSrc={profileImageSrc}
      role={role}
      href={href}
    ></MemberCard>
  );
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
  const { data } = await getMembers(customQuery());

  const professors = [];
  const graduateStudents = [];
  const undergraduateStudents = [];
  const alumni = [];

  for (let i = 0; i < data.length; i++) {
    const memberAttr = data[i].attributes;
    if (!memberAttr.role) {
      throw new Error('Role is the required relation');
    }

    const id = data[i].id;
    const firstName = memberAttr.firstName;
    const lastName = memberAttr.lastName;

    // TODO  Handle this shit
    const roleName = memberAttr.role.data.attributes.name;
    const href = `/members/${id}/projects`;

    let profileImageSrc = '';
    if (memberAttr.profileImage && memberAttr.profileImage.data) {
      profileImageSrc =
        process.env.BACKEND_URL + memberAttr.profileImage.data.attributes.url;
    }

    const card = memberCard(
      id,
      firstName,
      lastName,
      profileImageSrc,
      roleName,
      href
    );

    switch (memberAttr.role.data.attributes.group) {
      case 'professor': {
        professors.push(card);
        break;
      }
      case 'graduate_student': {
        graduateStudents.push(card);
        break;
      }
      case 'undergraduate_student': {
        undergraduateStudents.push(card);
        break;
      }
      case 'alumni': {
        alumni.push(card);
        break;
      }
    }
  }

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
