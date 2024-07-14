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
          <h4 className='pr-2'>{props.firstName}</h4>
          <h4>{props.lastName}</h4>
        </div>
        <h4 className='text-black-400 text-sm font-normal'>{props.role}</h4>
      </div>
    </Link>
  );
};

export default MemberCard;
