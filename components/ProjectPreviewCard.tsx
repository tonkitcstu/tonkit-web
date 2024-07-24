import Link from 'next/link';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import CustomAvatar from './CustomAvatar';

export interface Tag {
  name: string;
}

export interface Collaborator {
  name: string;
  profileImageSrc: string;
  href: string;
}

export interface Contributor {
  firstName: string;
  lastName: string;
  profileImageSrc: string;
  href: string;
}

interface ProjectPreviewCardProps {
  name: string;
  shortDescription: string;
  updatedDate: string;
  href: string;
  contributors: Contributor[];
  collaborators: Collaborator[];
  tags: Tag[];
}

function contributorComponents(contributors: Contributor[]) {
  const components = [];
  for (let i = 0; i < contributors.length; i++) {
    components.push(
      <CustomAvatar
        firstName={contributors[i].firstName}
        lastName={contributors[i].lastName}
        profileImageSrc={contributors[i].profileImageSrc}
        href={contributors[i].href}
      />
    );
  }
  return components;
}

function collaboratorComponents(collaborators: Collaborator[]) {
  const components = [];
  for (let i = 0; i < collaborators.length; i++) {
    components.push(
      <CustomAvatar
        firstName={collaborators[i].name}
        lastName=''
        profileImageSrc={collaborators[i].profileImageSrc}
        href={collaborators[i].href}
      />
    );
  }
  return components;
}

function tagComponents(tags: Tag[]) {
  const components = [];
  for (let i = 0; i < tags.length; i++) {
    components.push(
      <Badge
        variant='outline'
        className='text-sm font-normal border-0 text-white bg-blue-500'
      >
        {tags[i].name}
      </Badge>
    );
  }
  return components;
}

// TODO handle too many tags
const HorizontalPreviewCard: React.FunctionComponent<
  ProjectPreviewCardProps
> = (props) => {
  const contributors = contributorComponents(props.contributors);
  const collaborators = collaboratorComponents(props.collaborators);
  return (
    <Card className='text-black shadow-md'>
      <CardHeader>
        <Link href={props.href}>
          <CardTitle className='text-xl md:text-2xl font-normal hover:underline underline-offset-4'>
            {props.name}
          </CardTitle>
        </Link>
        <CardDescription className='text-black text-md md:text-lg font-light'>
          {props.shortDescription}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ul className='flex flex-wrap gap-2'>{tagComponents(props.tags)}</ul>
      </CardContent>
      <CardFooter>
        <div className='flex flex-col'>
          <div className='flex flex-wrap gap-2 md:gap-4'>
            <div className='flex items-center space-x-4'>
              {contributors.length > 0 ? (
                <div>
                  <Label className='text-sm font-normal'>Contributors</Label>
                  <ul className='flex gap-1 ps-1'>{contributors}</ul>
                </div>
              ) : (
                <></>
              )}
            </div>
            <div className='flex items-center space-x-4'>
              {collaborators.length > 0 ? (
                <div>
                  <Label className='text-sm font-normal'>Collaborators</Label>
                  <ul className='flex gap-1 ps-1'>{collaborators}</ul>
                </div>
              ) : (
                <></>
              )}
            </div>
          </div>
          <Link
            href={props.href}
            className='mt-10 text-blue-800 hover:text-blue-600 no-underline hover:underline underline-offset-4 decoration-blue-600'
          >
            Read more
          </Link>
        </div>
      </CardFooter>
    </Card>
  );
};

export default HorizontalPreviewCard;
