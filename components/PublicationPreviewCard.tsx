import Link from 'next/link';

interface PublicationPreviewCardProps {
  name: string;
  abstract: string;
  href: string;
}

// TODO handle too many tags
const HorizontalPreviewCard: React.FunctionComponent<
  PublicationPreviewCardProps
> = (props) => {
  return (
    <div className='flex flex-col text-blue border-0 shadow-none bg-white'>
      <Link href={props.href}>
        <h1 className='text-xl md:text-2xl font-normal hover:underline underline-offset-4 mb-1'>
          {props.name}
        </h1>
      </Link>
      <p className='text-black text-md md:text-lg font-light mb-4'>
        {props.abstract}
      </p>
      <Link
        href={props.href}
        className='mb-4 text-blue-800 hover:text-blue-600 no-underline hover:underline underline-offset-4 decoration-blue-600'
      >
        Read Full Article
      </Link>
      <hr className='bg-black-200' />
    </div>
  );
};

export default HorizontalPreviewCard;
