import MemberBox, { Member } from '@/components/MemberBox';
import Pagination from '@/components/Pagination';
import SearchBox from '@/components/SearchBox';
import * as qs from 'qs';

async function getMembers(queryString: string, currentPage: number) {
  const pageSize = 8;
  const query = qs.stringify({
    sort: ['roleTag'],
    populate: { profileImage: { fields: '*' }, projects: { fields: 'name' } },
    filters: {
      $or: [
        { firstName: { $containsi: queryString } },
        { lastName: { $containsi: queryString } },
      ],
    },
    pagination: {
      pageSize: pageSize,
      page: currentPage,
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

  const { data, meta } = await getMembers(query, currentPage);

  const members = [];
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
    members.push(member);
  }

  return (
    <div>
      <div className='mb-20 flex justify-end'>
        <SearchBox placeholder='Search members' width='41'></SearchBox>
      </div>
      <ul
        className={`grid grid-cols-1 gap-5 xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 md:gap-10 mb-20`}
      >
        <MemberBox members={members}></MemberBox>
      </ul>
      <div className='flex justify-center mb-20'>
        <Pagination
          currentPage={meta.pagination.page}
          pageCount={meta.pagination.pageCount}
        ></Pagination>
      </div>
    </div>
  );
};

export default MemberPage;
