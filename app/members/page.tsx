import MemberCard from '@/components/MemberCard';
import { roleTagToRoleString } from '@/lib/utils';
import * as qs from 'qs';

async function getMembers(queryString: string, currentPage: number) {
  const query = qs.stringify({
    sort: ['roleTag'],
    fields: ['firstName', 'lastName', 'updatedAt', 'roleTag', 'updatedAt'],
    populate: { profileImage: { fields: '*' }, projects: { fields: 'name' } },
  });

  const url = new URL('/api/members', process.env.BACKEND_URL);
  url.search = query;

  console.log(url.href);
  const res = await fetch(url.href, { next: { tags: ['member'] } });
  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }
  return res.json();
}

interface SearchParamsProps {
  searchParams?: {
    page?: string;
    query?: string;
  };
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

const MemberPage = async ({ searchParams }: Readonly<SearchParamsProps>) => {
  const query = searchParams?.query ?? '';
  const currentPage = Number(searchParams?.page) || 1;

  const { data } = await getMembers(query, currentPage);

  const professors = [];
  const students = [];
  for (let i = 0; i < data.length; i++) {
    const memberAttr = data[i].attributes;

    const id = data[i].id;
    const firstName = memberAttr.firstName;
    const lastName = memberAttr.lastName;
    const roleTag = memberAttr.roleTag;
    const href = '/members/' + id;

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
    <div className='mx-10'>
      <h1 className='text-5xl font-light inline-block bg-gradient-to-r from-blue via-blue-500 to-green text-transparent bg-clip-text'>
        Our members
      </h1>
      <p className='block mb-10'>
        This lab is running by these passionate people who is a hard-core
        computer nerd
      </p>

      <h3 className='block text-3xl font-light'>Professors</h3>
      <hr className='bg-black-200 my-5' />
      <ul
        className={`grid grid-cols-1 gap-5 xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 md:gap-10 mb-10`}
      >
        {professors}
      </ul>
      <h3 className='block text-3xl font-light'>Students</h3>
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
