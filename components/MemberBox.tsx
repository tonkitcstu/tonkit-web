import MemberCard from '@/components/MemberCard';

export interface Member {
  id: string;
  firstName: string;
  lastName: string;
  profileImageSrc: string;
  roleTag: string;
  href: string;
}

interface MemberBoxProps {
  members: Member[];
}

const MemberBox = async ({ members }: Readonly<MemberBoxProps>) => {
  const memberComponents = [];
  for (let i = 0; i < members.length; i++) {
    const m = members[i];

    const id = members[i].id;
    const firstName = m.firstName;
    const lastName = m.lastName;
    const profileImageSrc = m.profileImageSrc;
    const roleTag = roleTagToRoleString(m.roleTag);
    const href = m.href;

    memberComponents.push(
      memberComponent(id, firstName, lastName, profileImageSrc, roleTag, href)
    );
  }

  const membersBox = (
    <>
      {memberComponents.length > 0 ? (
        memberComponents
      ) : (
        <div>member not found</div>
      )}
    </>
  );
  return <>{membersBox}</>;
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
