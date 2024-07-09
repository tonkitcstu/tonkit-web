import Image from 'next/image';

interface HorizontalPreviewCardProps {
  name: string;
  imageSrc: string;
  shortDescription: string;
  updatedDate: string;
  href: string;
}

const HorizontalPreviewCard: React.FunctionComponent<
  HorizontalPreviewCardProps
> = (props) => {
  return (
    <div className='flex flex-row w-100 h-100 rounded-lg shadow-lg hover:shadow-md hover:bg-gray-100'>
      <div className='relative w-48 h-48 w-full'>
        <Image
          src={props.imageSrc}
          alt='No Image'
          layout='fill'
          objectFit='cover'
        />
      </div>

      <div className='pt-4  pl-4'>
        <time className='text-sm text-black-400'>{props.updatedDate}</time>
      </div>

      <div className='pr-4 pl-4 content-center border-1 border-gray-300 border-t-transparent rounded-b-lg'>
        <h1 className='text-xl font-bold text-black-700'>{props.name}</h1>
        <p className='text-md text-black-600 line-clamp-3'>
          {props.shortDescription}
        </p>
      </div>
    </div>
  );
};

export default HorizontalPreviewCard;
