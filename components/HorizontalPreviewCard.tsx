import Link from 'next/link';

interface HorizontalPreviewCardProps {
  name: string;
  shortDescription: string;
  updatedDate: string;
  href: string;
}

const HorizontalPreviewCard: React.FunctionComponent<
  HorizontalPreviewCardProps
> = (props) => {
  return (
    <Link
      href={props.href}
      className='border p-4 mx-4 md:mx-0 md:h-[10rem] rounded-lg shadow hover:bg-gray-100'
    >
      <time className='text-sm text-black-400'>{props.updatedDate}</time>

      <div>
        <h1 className='text-2xl font-bold text-black-700 hover:underline underline-offset-4'>
          {props.name}
        </h1>
        <p className='text-md text-black-600 line-clamp-3 mb-4'>
          {props.shortDescription}
        </p>
      </div>

      <h1 className='bottom-0 left-0 text-blue-800 hover:text-blue-600 no-underline hover:underline underline-offset-4 decoration-blue-600'>
        Read more
      </h1>
    </Link>
  );
};

export default HorizontalPreviewCard;
