import { Card, CardContent } from '@/components/ui/card';
import Tab from '@/components/Tab';
import Link from 'next/link';
import Image from 'next/image';
import * as qs from 'qs';
import { roleTagToRoleString } from '@/lib/utils';
import { getMembers } from '@/app/utils';

export async function generateStaticParams() {
  const url = new URL('/api/members', process.env.BACKEND_URL);
  const members = await fetch(url.href, {
    next: { tags: ['member'] },
  }).then((res) => res.json());

  /* eslint-disable @typescript-eslint/no-explicit-any */
  return members['data'].map((p: any) => ({
    id: p.id.toString(),
  }));
}

function customQuery(id: string) {
  const query = qs.stringify({
    filters: {
      id: id,
    },
    fields: [
      'firstName',
      'lastName',
      'researchInterest',
      'updatedAt',
      'roleTag',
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
  const { data } = await getMembers(customQuery(params.id));
  const memberAttr = data[0].attributes;

  let imageSrc = '';
  if (memberAttr.profileImage != null) {
    imageSrc =
      process.env.BACKEND_URL + memberAttr.profileImage.data.attributes.url;
  }
  const gitHubDisplayName =
    memberAttr.gitHub == null ? '-' : memberAttr.gitHub.replace('https://', '');

  const tabInfos = [
    { name: 'Projects', href: `/members/${params.id}/projects` },
    { name: 'Publications', href: `/members/${params.id}/publications` },
  ];

  return (
    <div className='flex flex-col gap2 w-full mt-10 max-w-[70rem]'>
      <Card className='flex rounded-lg overflow-hidden border-0 text-black shadow'>
        <CardContent className='flex p-0 w-full'>
          <div className='relative h-full w-full max-w-[18rem]'>
            <Image
              className='object-none object-top'
              src={imageSrc}
              alt=''
              layout='fill'
              objectFit='cover'
            />
          </div>
          <div className='flex flex-col p-6'>
            <div className='flex gap-1 text-3xl'>
              <h4>{`${memberAttr.firstName} ${memberAttr.lastName}`}</h4>
            </div>
            <h4 className='text-md font-normal text-black-400'>
              {roleTagToRoleString(memberAttr.roleTag)}
            </h4>
            <div className='flex flex-col mt-3'>
              <div className='text-lg'>Research Interest</div>
              <div className='text-md text-black-400'>
                {memberAttr.researchInterest ?? '-'}
              </div>
            </div>
            <div className='flex flex-col mt-3'>
              <div className='text-lg'>Email</div>
              <div className='text-md text-black-400'>
                {memberAttr.email ?? '-'}
              </div>
              <div className='text-lg'>GitHub</div>
              <Link
                href={memberAttr.gitHub ?? ''}
                className='text-md text-black-400'
              >
                <div
                  className={
                    gitHubDisplayName != '-'
                      ? 'hover:underline underline-offset-4'
                      : ''
                  }
                >
                  {gitHubDisplayName}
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
