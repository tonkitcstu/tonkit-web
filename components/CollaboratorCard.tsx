import Link from 'next/link';
import Image from 'next/image';

import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '@/components/ui/hover-card';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';

interface CollaboratorCardProps {
  name: string;
  profileImageSrc: string;
  href: string;
}

const CollaboratorCard: React.FunctionComponent<CollaboratorCardProps> = (
  props
) => {
  return (
    <HoverCard>
      <HoverCardContent>
        <div className='flex gap-1 justify-center'>{props.name}</div>
      </HoverCardContent>
      <HoverCardTrigger asChild>
        <Link href={props.href}>
          <div>
            <Image
              src={props.profileImageSrc}
              alt='@tonkit'
              width={700}
              height={475}
              className='max-w-full h-auto'
            />
          </div>
        </Link>
      </HoverCardTrigger>
    </HoverCard>
  );
};

export default CollaboratorCard;
