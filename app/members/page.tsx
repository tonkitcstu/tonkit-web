import MemberCard from '@/components/MemberCard';
import { roleTagToRoleString } from '@/lib/utils';
import * as qs from 'qs';
import { getMembers } from '../utils';

function customQuery() {
  const query = qs.stringify({
    sort: ['roleTag'],
    fields: ['firstName', 'lastName', 'updatedAt', 'roleTag', 'updatedAt'],
    populate: { profileImage: { fields: 'url' }, projects: { fields: 'name' } },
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

const MemberPage = async () => {
  const { data } = await getMembers(customQuery());

  const professors = [];
  const students = [];
  for (let i = 0; i < data.length; i++) {
    const memberAttr = data[i].attributes;

    const id = data[i].id;
    const firstName = memberAttr.firstName;
    const lastName = memberAttr.lastName;
    const roleTag = memberAttr.roleTag;
    const href = `/members/${id}/projects`;

    let profileImageSrc = '';
    if (memberAttr.profileImage != null) {
      profileImageSrc =
        process.env.BACKEND_URL + memberAttr.profileImage.data.attributes.url;
    }

    const card = memberCard(
      id,
      firstName,
      lastName,
      profileImageSrc,
      roleTagToRoleString(roleTag),
      href
    );

    if (memberAttr.roleTag.startsWith('professor')) {
      professors.push(card);
    } else {
      students.push(card);
    }
  }

  return (
    <div className='mx-10 max-w-[70rem]'>
      <h1 className='text-5xl font-light inline-block bg-gradient-to-r from-blue via-blue-500 to-green text-transparent bg-clip-text'>
        Our members
      </h1>
      <p className='block mb-10'>
        This lab is running by these passionate people who is a hard-core
        computer nerd
      </p>

      <div className='block text-3xl font-light'>Professors</div>
      <hr className='bg-black-200 my-5' />
      <ul
        className={`grid grid-cols-1 gap-5 xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 md:gap-10 mb-10`}
      >
        {professors}
      </ul>
      <div className='block text-3xl font-light'>Students</div>
      <hr className='bg-black-200 my-5' />
      <ul
        className={`grid grid-cols-1 gap-5 xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 md:gap-10 mb-20`}
      >
        {students}
      </ul>
    </div>
  );
};

export default MemberPage;
