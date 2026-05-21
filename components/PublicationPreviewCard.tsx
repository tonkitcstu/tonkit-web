import Link from 'next/link';
import { User, ArrowUpRight } from 'lucide-react';

export interface PubilcationAuthor {
  firstName: string;
  lastName: string;
  href: string;
}

interface PublicationPreviewCardProps {
  name: string;
  abstract: string;
  publishedIn: string;
  href: string;
  authors: PubilcationAuthor[];
}

const PublicationPreviewCard: React.FunctionComponent<
  PublicationPreviewCardProps
> = (props) => {
  return (
    <li className='flex flex-col gap-2 py-6 list-none'>
      {/* Title */}
      <h3 className='text-[17px] font-semibold leading-snug text-[#101828]'>
        {props.name}
      </h3>

      {/* Authors */}
      <div className='flex items-start gap-2'>
        <User className='w-4 h-4 text-[#6a7282] mt-0.5 shrink-0' />
        <div className='flex flex-wrap text-sm'>
          {props.authors.length === 0 ? (
            <span className='text-[#6a7282]'>—</span>
          ) : (
            props.authors.map((author, i) => (
              <span key={i}>
                {author.href ? (
                  <Link
                    href={author.href}
                    className='font-medium text-[#0092b8] hover:underline'
                  >
                    {author.firstName} {author.lastName}
                  </Link>
                ) : (
                  <span className='font-medium text-[#0092b8]'>
                    {author.firstName} {author.lastName}
                  </span>
                )}
                {i < props.authors.length - 1 && (
                  <span className='text-[#6a7282] mr-1'>,</span>
                )}
              </span>
            ))
          )}
        </div>
      </div>

      {/* Venue / year */}
      {props.publishedIn && (
        <p className='text-sm text-[#4a5565] pl-6'>{props.publishedIn}</p>
      )}

      {/* Link */}
      {props.href && props.href !== '#' ? (
        <Link
          href={props.href}
          className='inline-flex items-center gap-1 text-sm font-medium text-[#0092b8] pl-6 hover:underline w-fit'
        >
          Read Full Article
          <ArrowUpRight className='w-3.5 h-3.5' />
        </Link>
      ) : (
        <span className='inline-flex items-center gap-1 text-sm font-medium text-[#0092b8] pl-6 w-fit'>
          Read Full Article
          <ArrowUpRight className='w-3.5 h-3.5' />
        </span>
      )}
    </li>
  );
};

export default PublicationPreviewCard;
