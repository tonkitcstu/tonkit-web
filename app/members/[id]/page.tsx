
export async function generateStaticParams() {
  const members = await fetch('')
    .then(
      (res) => res.json()
    );

  return members.map((
    member: any // eslint-disable-line @typescript-eslint/no-explicit-any
  ) => ({
    id: member.id,
    firstName: member.firstName,
    middleName: member.middleName,
    lastName: member.lastName,
  }))
}

const Member = ({ params }: { params: { id: string } }) => {
  return (
    <div>
    </div>
  );
}

export default Member;
