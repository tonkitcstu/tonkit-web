import MemberCard from '@/components/MemberCard';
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

interface MemberBoxProps {
  query: string;
  currentPage: number;
}

const MemberBox = async ({ query, currentPage }: Readonly<MemberBoxProps>) => {
  const { data, meta } = await getMembers(query, currentPage);
  const members = data;

  const memberComponents = [];
  for (let i = 0; i < members.length; i++) {
    const memberAttr = members[i].attributes;

    const id = members[i].id;
    const firstName = memberAttr.firstName;
    const lastName = memberAttr.lastName;
    const role = roleTagToRoleString(memberAttr.roleTag);
    const href = '/members/' + id;

    let profileImageSrc = '';
    if (memberAttr.profileImage.data != null) {
      profileImageSrc =
        process.env.BACKEND_URL + memberAttr.profileImage.data.attributes.url;
    }
    memberComponents.push(
      memberComponent(id, firstName, lastName, profileImageSrc, role, href)
    );
  }

  const membersBox = (
    <div
      className={`grid grid-cols-1 gap-5 xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 md:gap-10`}
    >
      {memberComponents.length > 0 ? (
        memberComponents
      ) : (
        <div>member not found</div>
      )}
    </div>
  );

  return (
    <div>
      <div className='mb-20 flex justify-end'>
        <SearchBox placeholder='Search members' width='41'></SearchBox>
      </div>
      <div className='mb-20'>{membersBox}</div>
      <div className='flex justify-center mb-20'>
        <Pagination
          currentPage={meta.pagination.page}
          pageCount={meta.pagination.pageCount}
        ></Pagination>
      </div>
    </div>
  );
};

function memberComponent(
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

function roleTagToRoleString(roleTag: string) {
  const roleMapping: { [key: string]: string } = {
    professor_0_assistant: 'Assistant Professor',
    professor_1_accociate: 'Accociate Professor',
    student_0_phd: 'PhD Student',
    student_1_master: "Master's Student",
    student_2_fourth_year: 'Fourth Year Student',
    student_3_third_year: 'Third Year Student',
    student_4_second_year: 'Second Year Student',
    student_5_first_year: 'First Year Student',
  };

  let role = 'not specific';
  if (roleMapping[roleTag] != '') {
    role = roleMapping[roleTag];
  }
  return role;
}

export default MemberBox;
