import Image from 'next/image';
import Link from 'next/link';

interface AvartarProps {
  firstName: string;
  lastName: string;
  imageSrc: string;
  href: string;
}

const Avartar: React.FunctionComponent<AvartarProps> = (props) => {
  return (
    <Link href={props.href}>
      <div className='relative overflow-hidden rounded-full w-10 h-10 border-white border-2 mr-2 hover:opacity-95'>
        <Image
          src={props.imageSrc}
          alt='No Image'
          layout='fill'
          objectFit='cover'
        />
      </div>
    </Link>
  );
};

export default Avartar;
