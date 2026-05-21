import PublicationPreviewCard, {
  PubilcationAuthor,
} from '@/components/PublicationPreviewCard';
import EmptyState from '@/components/EmptyState';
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

const mockPublications: Publication[] = [
  {
    id: 1,
    documentID: 'mock-1',
    name: 'Algorithm for Calculation of the Measured Single Fly-over Aircraft Noise',
    abstract: '',
    publishedIn: '2023',
    href: '#',
    member: [],
    authors: [
      { id: 1, documentID: 'a1', firstName: 'Krittika', lastName: 'Lertsawat', href: '', publications: [] },
      { id: 2, documentID: 'a2', firstName: 'Thapana', lastName: 'Boonchoo', href: '', publications: [] },
    ],
  },
  {
    id: 2,
    documentID: 'mock-2',
    name: 'Analysis of the short-term noise situation around Bangkok International Airport',
    abstract: '',
    publishedIn: 'Inter-noise 2023, Chiba, Japan',
    href: '#',
    member: [],
    authors: [
      { id: 1, documentID: 'a1', firstName: 'Krittika', lastName: 'Lertsawat', href: '', publications: [] },
      { id: 3, documentID: 'a3', firstName: 'Alongkorn', lastName: 'Pimpin', href: '', publications: [] },
    ],
  },
];

const PublicationPage = async ({ params }: { params: { id: string } }) => {
  let publications: Publication[] = mockPublications;

  try {
    const members = await find<Member>({
      path: MemberAPI.path,
      queryString: memberQuery(params.id),
      tags: [MemberAPI.validateTag],
    });

    if ((members.data?.length ?? 0) > 0 && members.data![0].publications?.length > 0) {
      publications = members.data![0].publications;
    }
  } catch {
    // Strapi unavailable — show mock
  }

  const publicationPreviewCards: ReactElement[] = [];

  publications.forEach(function (publication: Publication) {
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
        <ul className='divide-y divide-[#e5e7eb] mb-16'>
          {publicationPreviewCards}
        </ul>
      ) : (
        <EmptyState
          icon={<svg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'><path d='M4 19.5A2.5 2.5 0 0 1 6.5 17H20'/><path d='M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z'/></svg>}
          title='No publications yet'
          description='Publications this member authored will appear here.'
        />
      )}
    </div>
  );
};

export default PublicationPage;
