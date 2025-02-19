import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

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
    <Card className='w-[300px] md:w-full border-0 shadow-none bg-white text-md md:text-xl'>
      <CardHeader className='pb-3 pt-2'>
        <CardTitle className='font-normal text-black'>{props.name}</CardTitle>
      </CardHeader>
      <CardContent className='flex flex-col space-y-2 pb-2'>
        <div className='md:flex space-x-2'>
          <div>Authors:</div>
          <ul className='md:flex flex-wrap space-x-2'>
            {props.authors.length == 0 ? (
              <span>-</span>
            ) : (
              props.authors.map((author, index) => {
                return author.href == '' ? (
                  <>
                    <span className={``}>
                      {author.firstName} {author.lastName};
                    </span>
                  </>
                ) : (
                  <Link key={index} href={author.href}>
                    <span className={`${linkTextStyle}`}>
                      {author.firstName} {author.lastName}
                    </span>
                    <span>;</span>
                  </Link>
                );
              })
            )}
          </ul>
        </div>
        <span>{props.publishedIn}</span>
        <Link href={props.href} className={`mb-4 ${linkTextStyle}`}>
          Read Full Article
        </Link>
        <hr className='bg-black-200' />
      </CardContent>
    </Card>
  );
};

export default PublicationPreviewCard;
