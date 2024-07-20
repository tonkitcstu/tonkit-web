import CustomPagination from '@/components/CustomPagination';
import PublicationPreviewCard from '@/components/PublicationPreviewCard';
import NotFound from '@/components/NotFound';
import * as qs from 'qs';
import { Suspense } from 'react';
import { getMembers, getPublications } from '@/utils/getPublications';

function customQuery(memberID: string) {
  const query = qs.stringify({
    filters: {
      id: memberID,
    },
    fields: [],
    sort: ['updatedAt:desc'],
    populate: {
      publications: {
        fields: ['name', 'href', 'abstract'],
      },
    },
  });
  return query;
}

function publicationPreviewCard(
  id: string,
  name: string,
  abstract: string,
  href: string
) {
  return (
    <PublicationPreviewCard
      key={id}
      name={name}
      abstract={abstract}
      href={href}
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

    publicationPreviewCards.push(
      publicationPreviewCard(id, name, abstract, href)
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
        <div className='flex justify-center items-center h-dvh'>
          <NotFound shortDescription='Publications Not Found' />
        </div>
      )}
    </div>
  );
};

export default PublicationPage;
