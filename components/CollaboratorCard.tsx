import Link from 'next/link';
import Image from 'next/image';

interface CollaboratorCardProps {
  name: string;
  profileImageSrc: string;
  href: string;
}

const CollaboratorCard: React.FunctionComponent<CollaboratorCardProps> = (
  props
) => {
  return (
    <Link href={props.href} className='group'>
      <div className='relative w-16 h-16 rounded-full overflow-hidden border-2 border-[#f3f4f6] group-hover:border-[#0092b8] transition-colors shrink-0'>
        {props.profileImageSrc ? (
          <Image
            src={props.profileImageSrc}
            alt={props.name}
            fill
            className='object-cover'
          />
        ) : (
          <div className='w-full h-full bg-gradient-to-br from-[#a2f4fd] to-[#8ec5ff] flex items-center justify-center'>
            <span className='text-white text-lg font-bold select-none'>
              {props.name[0]}
            </span>
          </div>
        )}
      </div>
    </Link>
  );
};

export default CollaboratorCard;
