import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import Link from 'next/link';
import Image from 'next/image';
import { roleTagToRoleString } from '@/lib/utils';
import * as qs from 'qs';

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

async function getMemberByID(id: string) {
  const query = qs.stringify({
    filters: {
      id: id,
    },
    fields: [
      'firstName',
      'lastName',
      'updatedAt',
      'roleTag',
      'email',
      'gitHub',
    ],
    populate: {
      profileImage: {
        fields: ['url'],
      },
      projects: {
        fields: ['name', 'shortDescription', 'updatedAt'],
      },
      publication: {
        fields: ['name', 'href', 'updatedAt'],
      },
    },
  });

  const url = new URL('/api/members', process.env.BACKEND_URL);
  url.search = query;

  const res = await fetch(url.href, { next: { tags: ['member'] } });
  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }
  return res.json();
}

const Member = async ({ params }: { params: { id: string } }) => {
  const { data } = await getMemberByID(params.id);
  const memberAttr = data[0].attributes;

  let imageSrc = '';
  if (memberAttr.profileImage != null) {
    imageSrc =
      process.env.BACKEND_URL + memberAttr.profileImage.data.attributes.url;
  }

  const gitHubDisplayName =
    memberAttr.gitHub == null ? '-' : memberAttr.gitHub.replace('https://', '');

  return (
    <div>
      <Card className='rounded-lg overflow-hidden border-0 w-[22rem]'>
        <div className='relative h-[25rem] w-full'>
          <Image
            className='object-none object-top'
            src={imageSrc}
            alt=''
            layout='fill'
            objectFit='cover'
          />
        </div>

        <CardContent className='my-3'>
          <div className='flex gap-1 text-black text-3xl'>
            <h4>{`${memberAttr.firstName} ${memberAttr.lastName}`}</h4>
          </div>

          <h4 className='text-md font-normal text-black-400'>
            {roleTagToRoleString(memberAttr.roleTag)}
          </h4>
          <div className='my-3'>
            <div className='text-lg text-black'>Email</div>
            <div className='text-md text-black-400'>
              {memberAttr.email ?? '-'}
            </div>
            <div className='text-lg text-black'>GitHub</div>
            <Link
              href={memberAttr.gitHub ?? ''}
              className='text-md text-black-400 hover:underline underline-offset-4'
            >
              <div className='text-md text-black-400'>{gitHubDisplayName}</div>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Member;
