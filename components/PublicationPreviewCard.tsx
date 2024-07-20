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
    <div className='text-blue border-0 shadow-none bg-white'>
      <Link href={props.href}>
        <h1 className='text-2xl font-normal hover:underline underline-offset-4 mb-1'>
          {props.name}
        </h1>
      </Link>
      <p className='text-black text-lg font-light mb-4'>{props.abstract}</p>
      <hr className='bg-black-200' />
    </div>
  );
};

export default HorizontalPreviewCard;
