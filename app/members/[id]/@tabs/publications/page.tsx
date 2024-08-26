import PublicationPreviewCard, {
  PubilcationAuthor,
} from '@/components/PublicationPreviewCard';
import * as qs from 'qs';
import { getMembers } from '@/utils/getPublications';

function customQuery(memberID: string) {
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

function publicationPreviewCard(
  id: string,
  name: string,
  abstract: string,
  publishedIn: string,
  href: string,
  authors: PubilcationAuthor[]
) {
  return (
    <PublicationPreviewCard
      key={id}
      name={name}
      abstract={abstract}
      publishedIn={publishedIn}
      href={href}
      authors={authors}
    ></PublicationPreviewCard>
  );
}

const PublicationPage = async ({ params }: { params: { id: string } }) => {
  const { data } = await getMembers(customQuery(params.id));
  if (data.length === 0) {
    return <></>;
  }

  const publicationData = data[0].attributes.publications.data;
  const publicationPreviewCards = [];

  for (let i = 0; i < publicationData.length; i++) {
    const publicationAttr = publicationData[i].attributes;

    const id = publicationData[i].id;
    const name = publicationAttr.name;
    const abstract = publicationAttr.abstract;
    const href = publicationAttr.href;
    const publishedIn = publicationAttr.publishedIn;

    const authors: PubilcationAuthor[] = publicationAttr.authors.data.map(
      (author: any) => {
        const newAuthor: PubilcationAuthor = {
          firstName: author.attributes.firstName ?? '',
          lastName: author.attributes.lastName ?? '',
          href: author.attributes.href ?? '',
        };
        return newAuthor;
      }
    );

    publicationPreviewCards.push(
      publicationPreviewCard(id, name, abstract, publishedIn, href, authors)
    );
  }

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
