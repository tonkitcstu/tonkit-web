import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '@/components/ui/hover-card';
import Image from 'next/image';
import Link from 'next/link';

interface CustomAvatarProps {
  firstName: string;
  lastName: string;
  profileImageSrc: string;
  href: string;
}

// TODO handle too many tags
const CustomAvatar: React.FunctionComponent<CustomAvatarProps> = (props) => {
  const fallbackName =
    props.firstName.charAt(0).toUpperCase() +
    props.lastName.charAt(0).toUpperCase();
  return (
    <>
      <HoverCard>
        <HoverCardContent>
          <div className='flex gap-1 justify-center'>
            <h4>{props.firstName}</h4>
            <h4>{props.lastName}</h4>
          </div>
        </HoverCardContent>
        <HoverCardTrigger asChild>
          <Link href={props.href}>
            <Avatar className='border-2 border-white'>
              <AvatarImage asChild src={props.profileImageSrc} alt='@tonkit'>
                <Image
                  className='object-none object-top'
                  src={props.profileImageSrc}
                  alt='@tonkit'
                  layout='fill'
                  objectFit='cover'
                />
              </AvatarImage>
              <AvatarFallback className='bg-blue text-white'>
                {fallbackName}
              </AvatarFallback>
            </Avatar>
          </Link>
        </HoverCardTrigger>
      </HoverCard>
    </>
  );
};

export default CustomAvatar;
