import PublicationPreviewCard, {
  PubilcationAuthor,
} from '@/components/PublicationPreviewCard';
import * as qs from 'qs';
import { Member, Publication } from '../../../../../strapi/response';
import { MemberAPI, find } from '../../../../../strapi/api';
import { ReactElement } from 'react';

function memberQuery(memberID: string) {
  const query = qs.stringify({
    filters: {
      id: memberID,
    },
    fields: [],
    sort: ['updatedAt:desc'],
    populate: {
      publications: {
        fields: ['name', 'href', 'abstract', 'publishedIn'],
        populate: {
          authors: { fields: ['firstName', 'lastName', 'href'] },
        },
      },
    },
  });
  return query;
}

const PublicationPage = async ({ params }: { params: { id: string } }) => {
  const members = await find<Member>({
    path: MemberAPI.path,
    queryString: memberQuery(params.id),
    tags: [MemberAPI.validateTag],
  });

  if (members.data?.length === 0) {
    return <></>;
  }
  const publicationPreviewCards: ReactElement[] = [];

  members.data![0].publications.forEach(function (publication: Publication) {
    const authors: PubilcationAuthor[] = [];
    publication.authors?.forEach(function (author: PubilcationAuthor) {
      authors.push({
        firstName: author.firstName ?? '',
        lastName: author.lastName ?? '',
        href: author.href ?? '',
      });
    });

    publicationPreviewCards.push(
      <PublicationPreviewCard
        key={publication.id}
        name={publication.name}
        abstract={publication.abstract}
        publishedIn={publication.publishedIn}
        href={publication.href ?? ''}
        authors={authors}
      />
    );
  });

  return (
    <div>
      {publicationPreviewCards.length > 0 ? (
        <>
          <ul className='grid gap-3 md:gap-4 mb-20'>
            {publicationPreviewCards}
          </ul>
        </>
      ) : (
        <></>
      )}
    </div>
  );
};

export default PublicationPage;
