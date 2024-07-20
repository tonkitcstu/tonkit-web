import { Card, CardContent } from '@/components/ui/card';
import { toUpdateDateString, roleTagToRoleString } from '@/lib/utils';
import ProjectPreviewCard, {
  Tag,
  Contributor,
  Collabolator,
} from '@/components/ProjectPreviewCard';
import Link from 'next/link';
import Image from 'next/image';
import * as qs from 'qs';
import NotFound from '@/components/NotFound';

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
      projects: {
        fields: ['name', 'shortDescription', 'updatedAt'],
        populate: {
          contributors: {
            fields: ['firstName', 'lastName'],
            populate: { profileImage: { fields: ['url'] } },
          },
          tags: {
            fields: ['name'],
          },
        },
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

function projectPreviewCard(
  id: string,
  name: string,
  shortDescription: string,
  updatedDate: string,
  href: string,
  tags: Tag[],
  contributors: Contributor[],
  collabolators: Collabolator[]
) {
  return (
    <ProjectPreviewCard
      key={id}
      name={name}
      shortDescription={shortDescription}
      updatedDate={updatedDate}
      href={href}
      tags={tags}
      contributors={contributors}
      collabolators={collabolators}
    ></ProjectPreviewCard>
  );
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

  const projectPreviewCards = [];
  if (memberAttr.projects != null) {
    for (let i = 0; i < memberAttr.projects.data.length; i++) {
      const projectData = memberAttr.projects.data;
      const projectAttr = projectData[i].attributes;

      const id = projectData[i].id;
      const name = projectAttr.name;
      const shortDescription = projectAttr.shortDescription;
      const updatedDateString = toUpdateDateString(projectAttr.updatedAt);
      const href = '/projects/' + id;

      const tags: Tag[] = [];
      if (projectAttr.tags != null) {
        projectAttr.tags.data.forEach((tag: any) => {
          const tagAttr = tag.attributes;
          tags.push({
            name: tagAttr.name,
          });
        });
      }

      const contributors: Contributor[] = [];
      if (projectAttr.contributors != null) {
        projectAttr.contributors.data.forEach((contributor: any) => {
          const contributorAttr = contributor.attributes;
          contributors.push({
            firstName: contributorAttr.firstName,
            lastName: contributorAttr.lastName,
            profileImageSrc:
              process.env.BACKEND_URL +
              contributorAttr.profileImage.data.attributes.url,
            href: '/members/' + contributor.id,
          });
        });
      }
      const collabolators: Collabolator[] = [];

      projectPreviewCards.push(
        projectPreviewCard(
          id,
          name,
          shortDescription,
          updatedDateString,
          href,
          tags,
          contributors,
          collabolators
        )
      );
    }
  }

  return (
    <div className='container-xl flex flex-col gap-3 w-full max-w-[70rem]'>
      <Card className='flex w-full rounded-lg overflow-hidden border-0 text-black shadow'>
        <div className='relative h-full w-full max-w-[18rem]'>
          <Image
            className='object-none object-top'
            src={imageSrc}
            alt=''
            layout='fill'
            objectFit='cover'
          />
        </div>
        <CardContent className='my-3'>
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
              className='text-md text-black-400 hover:underline underline-offset-4'
            >
              <div className='text-md text-black-400'>{gitHubDisplayName}</div>
            </Link>
          </div>
        </CardContent>
      </Card>
      <div>
        {projectPreviewCards.length > 0 ? (
          <>
            <ul className='grid gap-3 md:gap-4 mb-20'>{projectPreviewCards}</ul>
          </>
        ) : (
          <></>
        )}
      </div>
    </div>
  );
};

export default Member;
