import Link from 'next/link';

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

// TODO handle too many tags
const PublicationPreviewCard: React.FunctionComponent<
  PublicationPreviewCardProps
> = (props) => {
  const linkTextStyle =
    'text-blue-800 no-underline hover:underline underline-offset-4';

  return (
    <div className='flex flex-col border-0 shadow-none bg-white text-black text-lg'>
      <div className='mb-2'>
        <h1 className={`text-xl md:text-2xl font-normal`}>{props.name}</h1>
        <ul className='flex gap-2'>
          <div>Authors:</div>
          {props.authors.length == 0 ? (
            <span>-</span>
          ) : (
            props.authors.map((author, index) => {
              return author.href == '' ? (
                <>
                  <span className={`inline-block`}>
                    {author.firstName} {author.lastName};
                  </span>
                </>
              ) : (
                <Link key={index} href={author.href}>
                  <span className={`inline-block ${linkTextStyle}`}>
                    {author.firstName} {author.lastName}
                  </span>
                  <span>;</span>
                </Link>
              );
            })
          )}
        </ul>
        <span>{props.publishedIn}</span>
      </div>
      <Link href={props.href} className={`mb-4 ${linkTextStyle}`}>
        Read Full Article
      </Link>
      <hr className='bg-black-200' />
    </div>
  );
};

export default PublicationPreviewCard;
