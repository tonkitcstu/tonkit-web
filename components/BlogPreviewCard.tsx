import Image from 'next/image';
import Link from 'next/link';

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
      className='relative flex flex-col w-full h-full justify-between overflow-hidden rounded-lg shadow-lg hover:shadow-md hover:bg-gray-100'
    >
      <div className='relative flex-none h-40 md:h-52 w-full'>
        <Image
          src={props.imageSrc}
          alt='@tonkit'
          layout='fill'
          objectFit='cover'
        />
      </div>
      <div className='py-2 px-4 text-pretty'>
        <time className='text-sm text-black-400'>{props.updatedDate}</time>
        <h1 className='text-lg font-semibold text-black-700'>{props.name}</h1>
        <p className='text-sm text-black-600 line-clamp-3'>
          {props.shortDescription}
        </p>
      </div>
      <h1 className='pl-4 pb-4 text-blue-800 hover:text-blue-600 no-underline hover:underline underline-offset-4 decoration-blue-600'>
        Read more
      </h1>
    </Link>
  );
};

export default BlogPreviewCard;
