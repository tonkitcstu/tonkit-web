import Image from 'next/image';
import Link from 'next/link';

interface MemberCardProps {
  firstName: string;
  lastName: string;
  profileImageSrc: string;
  role: string;
  href: string;
}

const MemberCard: React.FunctionComponent<MemberCardProps> = (props) => {
  return (
    <Link
      href={props.href}
      className='relative h-[20rem] overflow-hidden rounded-lg shadow-lg hover:shadow-md hover:bg-gray-100'
    >
      <div className='relative h-60 w-full'>
        <Image
          className='object-none object-top'
          src={props.profileImageSrc}
          alt='No Image'
          layout='fill'
          objectFit='cover'
        />
      </div>
      <div className='px-4 py-3 flex flex-col items-right'>
        <div className='flex flex-row text-lg text-black-700'>
          <div className='pr-2'>{props.firstName}</div>
          <div>{props.lastName}</div>
        </div>
        <div className='text-black-400 text-sm font-normal'>{props.role}</div>
      </div>
    </Link>
  );
};

export default MemberCard;
