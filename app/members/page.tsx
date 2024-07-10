import MemberBox, { Member } from '@/components/MemberBox';
import Pagination from '@/components/Pagination';
import SearchBox from '@/components/SearchBox';
import * as qs from 'qs';

async function getMembers(queryString: string, currentPage: number) {
  const query = qs.stringify({
    sort: ['roleTag'],
    populate: { profileImage: { fields: '*' }, projects: { fields: 'name' } },
    filters: {
      $or: [
        { firstName: { $containsi: queryString } },
        { lastName: { $containsi: queryString } },
      ],
    },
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
    const href = '/data/' + id;

    let profileImageSrc = '';
    if (memberAttr.profileImage.data != null) {
      profileImageSrc =
        process.env.BACKEND_URL + memberAttr.profileImage.data.attributes.url;
    }

    const member: Member = {
      id: id,
      firstName: firstName,
      lastName: lastName,
      profileImageSrc: profileImageSrc,
      roleTag: roleTag,
      href: href,
    };

    if (memberAttr.roleTag.startsWith('professor')) {
      professors.push(member);
    } else {
      students.push(member);
    }
  }

  return (
    <div>
      <h1 className='text-5xl font-light inline-block bg-gradient-to-r from-blue via-blue-500 to-green text-transparent bg-clip-text'>
        Our members
      </h1>
      <p className='block mb-10'>
        This lab is running by these passionate people who is a hard-core
        computer nerd
      </p>

      <h3 className='block text-3xl font-light'>Professors</h3>
      <hr className='h-0.5 mb-5 mt-3 bg-black-200 border-0' />
      <ul
        className={`grid grid-cols-1 gap-5 xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 md:gap-10 mb-10`}
      >
        <MemberBox members={professors}></MemberBox>
      </ul>
      <h3 className='block text-3xl font-light'>Students</h3>
      <hr className='h-0.5 mb-5 mt-3 bg-black-200 border-0' />
      <ul
        className={`grid grid-cols-1 gap-5 xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 md:gap-10 mb-20`}
      >
        <MemberBox members={students}></MemberBox>
      </ul>
    </div>
  );
};

export default MemberPage;
