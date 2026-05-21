import { Card, CardContent } from '@/components/ui/card';
import Tab from '@/components/Tab';
import Link from 'next/link';
import Image from 'next/image';
import * as qs from 'qs';
import TextWithLineBreak from '@/components/TextWithLineBreak';
import { MemberAPI, find } from '../../../strapi/api';
import { Member } from '../../../strapi/response';

export async function generateStaticParams() {
  const members = await find<Member>({
    path: MemberAPI.path,
    queryString: '',
    tags: [MemberAPI.validateTag],
  });

  const memberIDs: { id: string }[] = [];
  members.data?.map(function (member: Member) {
    memberIDs.push({
      id: member.id.toString(),
    });
  });
  return memberIDs;
}

function memberQuery(id: string) {
  const query = qs.stringify({
    filters: {
      id: id,
    },
    fields: [
      'firstName',
      'lastName',
      'researchInterest',
      'updatedAt',
      'email',
      'gitHub',
    ],
    populate: {
      profileImage: {
        fields: ['url'],
      },
    },
  });
  return query;
}

export default async function Layout({
  params,
  tabs,
}: {
  params: { id: string };
  tabs: React.ReactNode;
}) {
  const members = await find<Member>({
    path: MemberAPI.path,
    queryString: memberQuery(params.id),
    tags: [MemberAPI.validateTag],
  });

  // TODO handle it properly
  if (members.data?.length === 0) {
    return <>404</>;
  }

  const member = members.data![0];
  const gitHubURL =
    member.gitHub == null ? '-' : member.gitHub.replace('https://', '');
  const tabInfos = [
    { name: 'Projects', href: `/members/${params.id}/projects` },
    { name: 'Publications', href: `/members/${params.id}/publications` },
  ];

  return (
    <div className='flex flex-col gap2 w-full mt-10 mx-auto px-6 lg:px-0 max-w-[70rem]'>
      <Card className='flex rounded-lg overflow-hidden border-0 text-black shadow'>
        <CardContent className='md:flex p-0 w-full'>
          <div className='relative h-[24rem] md:h-full w-full md:max-w-[18rem]'>
            <Image
              className='object-none object-top'
              src={
                member.profileImage
                  ? process.env.BACKEND_URL + member.profileImage.url
                  : ''
              }
              alt=''
              layout='fill'
              objectFit='cover'
            />
          </div>
          <div className='flex flex-col p-6'>
            <div className='flex gap-1 text-3xl'>
              <h4>{`${member.firstName} ${member.lastName}`}</h4>
            </div>
            <h4 className='text-md font-normal text-black-400'></h4>
            <div className='flex flex-col mt-3'>
              <div className='text-lg'>Research Interest</div>
              <div className='text-md text-black-400'>
                <TextWithLineBreak text={member.researchInterest ?? '-'} />
              </div>
            </div>
            <div className='flex flex-col mt-3'>
              <div className='text-lg'>Email</div>
              <div className='text-md text-black-400'>
                {member.email ?? '-'}
              </div>
              <div className='text-lg'>GitHub</div>
              <Link
                href={member.gitHub ?? ''}
                className='text-md text-black-400'
              >
                <div
                  className={
                    gitHubURL != '-' ? 'hover:underline underline-offset-4' : ''
                  }
                >
                  {gitHubURL}
                </div>
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>
      <div className='flex flex-col gap-6 my-6'>
        <Tab tabInfos={tabInfos} />
        <div>{tabs}</div>
      </div>
    </div>
  );
}
