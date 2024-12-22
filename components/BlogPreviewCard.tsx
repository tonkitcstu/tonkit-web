import Image from 'next/image';
import Link from 'next/link';
import { Label } from './ui/label';

interface BlogPreviewCardProps {
  name: string;
  imageSrc: string;
  shortDescription: string;
  updatedDate: string;
  href: string;
}

const BlogPreviewCard: React.FunctionComponent<BlogPreviewCardProps> = (
  props
) => {
  return (
    <Link
      href={props.href}
      className='relative w-full h-full overflow-hidden rounded-lg shadow-lg hover:shadow-md hover:bg-gray-100'
    >
      <div className='relative h-40 md:h-52 w-full'>
        <Image
          src={props.imageSrc}
          alt='@tonkit'
          layout='fill'
          objectFit='cover'
        />
      </div>
      <div className='flex flex-col my-2 px-4 gap-[10px] h-40'>
        <time className='text-sm text-black-400'>{props.updatedDate}</time>
        <Label className='text-lg font-semibold text-black-700  break-words line-clamp-2 leading-tight'>
          {props.name}
        </Label>
        <p className='text-sm text-black-600 break-words line-clamp-4 leading-tight'>
          {props.shortDescription}
        </p>
      </div>
      <div className='mb-2 px-4 text-blue-800 hover:text-blue-600 no-underline hover:underline underline-offset-4 decoration-blue-600'>
        Read more
      </div>
    </Link>
  );
};

export default BlogPreviewCard;
