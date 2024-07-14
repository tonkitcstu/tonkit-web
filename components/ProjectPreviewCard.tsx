import Link from 'next/link';
import Image from 'next/image';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

export interface Tag {
  name: string;
}

export interface Collabolator {
  name: string;
}

export interface Contributor {
  firstName: string;
  lastName: string;
  profileImageSrc: string;
}

interface ProjectPreviewCardProps {
  name: string;
  shortDescription: string;
  updatedDate: string;
  href: string;
  contributors: Contributor[];
  collabolators: Collabolator[];
  tags: Tag[];
}

function contributorComponents(contributors: Contributor[]) {
  let components = [];
  for (let i = 0; i < contributors.length; i++) {
    console.log(contributors[i].profileImageSrc);
    const fallbackName =
      contributors[i].firstName.charAt(0).toUpperCase() +
      contributors[i].lastName.charAt(0).toUpperCase();
    components.push(
      <Avatar className='border-2 border-white'>
        <AvatarImage
          asChild
          src={contributors[i].profileImageSrc}
          alt='@tonkit'
        >
          <Image
            className='object-none object-top'
            src={contributors[i].profileImageSrc}
            alt='@tonkit'
            layout='fill'
            objectFit='cover'
          />
        </AvatarImage>
        <AvatarFallback className='bg-blue text-white'>
          {fallbackName}
        </AvatarFallback>
      </Avatar>
    );
  }
  return components;
}

function tagComponents(tags: Tag[]) {
  let components = [];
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
  return (
    <Card className='text-black shadow-md mx-10 md:mx-20'>
      <CardHeader>
        <Link href={props.href}>
          <CardTitle className='text-2xl font-normal hover:underline underline-offset-4'>
            {props.name}
          </CardTitle>
        </Link>
        <CardDescription className='text-black text-lg font-light'>
          {props.shortDescription}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ul className='flex gap-2'>{tagComponents(props.tags)}</ul>
      </CardContent>
      <CardFooter>
        <div className='flex items-center space-x-4 '>
          <div>
            <Label className='text-sm font-normal'>Contributors</Label>
            <ul className='flex gap-2 -space-x-4 rtl:space-x-reverse'>
              {contributorComponents(props.contributors)}
            </ul>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
};

export default HorizontalPreviewCard;
