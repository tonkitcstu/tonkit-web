import Image from 'next/image';
import * as qs from 'qs';
import { Mail, Github } from 'lucide-react';
import { MemberAPI, find } from '../../../strapi/api';
import { Member, Project, Publication } from '../../../strapi/response';
import ProjectPreviewCard, {
  Tag as CardTag,
  Contributor as CardContributor,
  Collaborator as CardCollaborator,
} from '@/components/ProjectPreviewCard';
import PublicationPreviewCard, {
  PubilcationAuthor,
} from '@/components/PublicationPreviewCard';
import EmptyState from '@/components/EmptyState';
import { toUpdateDateString } from '@/lib/utils';

const mockMember = {
  id: 1,
  firstName: 'Wannida',
  lastName: 'Putthividhya, Ph.D.',
  researchInterest: 'Internet of Things\nCloud Computing\nNetworking\nMachine Learning',
  email: 'wannida@example.ac.th',
  gitHub: 'https://github.com/wannida',
  profileImage: null,
  role: { name: 'Assistant Professor' },
  projects: [
    {
      id: 1,
      documentID: 'mock-1',
      name: 'Noise Map',
      shortDescription: 'Developing tools to create noise exposure contour data using IoT devices, mobile applications, and chatbots with geographic position overlay on a map.',
      updatedAt: '2025-02-19T00:00:00.000Z',
      tags: [{ id: 1, documentID: 't1', name: 'Internet of Things', projects: [] }],
      contributors: [],
      collaborators: [],
      content: [],
    },
    {
      id: 2,
      documentID: 'mock-2',
      name: 'Aircraft Noise Calculator',
      shortDescription: 'A calculation algorithm using machine learning for a single flyover aircraft noise event to determine cumulative aircraft noise levels.',
      updatedAt: '2025-02-15T00:00:00.000Z',
      tags: [{ id: 2, documentID: 't2', name: 'Machine Learning', projects: [] }],
      contributors: [],
      collaborators: [],
      content: [],
    },
    {
      id: 3,
      documentID: 'mock-3',
      name: 'Smart Air Quality Monitor',
      shortDescription: 'Real-time air quality monitoring system using low-cost sensors deployed across urban areas, with data visualization dashboards and mobile alerts.',
      updatedAt: '2025-01-30T00:00:00.000Z',
      tags: [
        { id: 1, documentID: 't1', name: 'Internet of Things', projects: [] },
        { id: 3, documentID: 't3', name: 'Cloud Computing', projects: [] },
      ],
      contributors: [],
      collaborators: [],
      content: [],
    },
    {
      id: 4,
      documentID: 'mock-4',
      name: 'Indoor Localization System',
      shortDescription: 'Fingerprint-based indoor positioning using Wi-Fi signals and deep learning to achieve sub-meter accuracy in complex building environments.',
      updatedAt: '2024-12-10T00:00:00.000Z',
      tags: [{ id: 4, documentID: 't4', name: 'Networking', projects: [] }],
      contributors: [],
      collaborators: [],
      content: [],
    },
    {
      id: 5,
      documentID: 'mock-5',
      name: 'Edge AI Inference Framework',
      shortDescription: 'Lightweight inference framework for deploying trained neural networks on resource-constrained IoT edge devices with optimized power consumption.',
      updatedAt: '2024-11-05T00:00:00.000Z',
      tags: [
        { id: 2, documentID: 't2', name: 'Machine Learning', projects: [] },
        { id: 1, documentID: 't1', name: 'Internet of Things', projects: [] },
      ],
      contributors: [],
      collaborators: [],
      content: [],
    },
    {
      id: 6,
      documentID: 'mock-6',
      name: 'Campus Network Digital Twin',
      shortDescription: 'Digital twin model of a university campus network for simulating traffic loads, fault injection, and capacity planning without disrupting live infrastructure.',
      updatedAt: '2024-09-22T00:00:00.000Z',
      tags: [{ id: 4, documentID: 't4', name: 'Networking', projects: [] }],
      contributors: [],
      collaborators: [],
      content: [],
    },
    {
      id: 7,
      documentID: 'mock-7',
      name: 'Predictive Maintenance Platform',
      shortDescription: 'Cloud-based predictive maintenance solution that ingests vibration sensor streams and uses anomaly detection to forecast equipment failures before they occur.',
      updatedAt: '2024-07-14T00:00:00.000Z',
      tags: [
        { id: 3, documentID: 't3', name: 'Cloud Computing', projects: [] },
        { id: 2, documentID: 't2', name: 'Machine Learning', projects: [] },
      ],
      contributors: [],
      collaborators: [],
      content: [],
    },
    {
      id: 8,
      documentID: 'mock-8',
      name: 'Federated Learning for Medical IoT',
      shortDescription: 'Privacy-preserving federated learning framework enabling hospitals to collaboratively train diagnostic models without sharing patient data.',
      updatedAt: '2024-05-01T00:00:00.000Z',
      tags: [
        { id: 2, documentID: 't2', name: 'Machine Learning', projects: [] },
        { id: 1, documentID: 't1', name: 'Internet of Things', projects: [] },
      ],
      contributors: [],
      collaborators: [],
      content: [],
    },
  ] as Project[],
  publications: [
    {
      id: 1,
      documentID: 'mock-p1',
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
      documentID: 'mock-p2',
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
    {
      id: 3,
      documentID: 'mock-p3',
      name: 'Deep Learning-Based Anomaly Detection for IoT Sensor Streams',
      abstract: '',
      publishedIn: 'IEEE Internet of Things Journal, 2024',
      href: '#',
      member: [],
      authors: [
        { id: 1, documentID: 'a1', firstName: 'Krittika', lastName: 'Lertsawat', href: '', publications: [] },
        { id: 4, documentID: 'a4', firstName: 'Wannida', lastName: 'Putthividhya', href: '', publications: [] },
      ],
    },
    {
      id: 4,
      documentID: 'mock-p4',
      name: 'Federated Learning with Differential Privacy for Healthcare IoT Networks',
      abstract: '',
      publishedIn: 'ACM CCS Workshop on Privacy in the Electronic Society, 2024',
      href: '#',
      member: [],
      authors: [
        { id: 4, documentID: 'a4', firstName: 'Wannida', lastName: 'Putthividhya', href: '', publications: [] },
        { id: 5, documentID: 'a5', firstName: 'Nattapon', lastName: 'Siripanumas', href: '', publications: [] },
      ],
    },
    {
      id: 5,
      documentID: 'mock-p5',
      name: 'Wi-Fi Fingerprinting with Transfer Learning for Indoor Localization',
      abstract: '',
      publishedIn: 'IEEE Wireless Communications and Networking Conference, 2023',
      href: '#',
      member: [],
      authors: [
        { id: 3, documentID: 'a3', firstName: 'Alongkorn', lastName: 'Pimpin', href: '', publications: [] },
        { id: 4, documentID: 'a4', firstName: 'Wannida', lastName: 'Putthividhya', href: '', publications: [] },
        { id: 6, documentID: 'a6', firstName: 'Suchada', lastName: 'Rungta', href: '', publications: [] },
      ],
    },
    {
      id: 6,
      documentID: 'mock-p6',
      name: 'Edge Computing Resource Allocation for Real-Time Machine Learning Inference',
      abstract: '',
      publishedIn: 'Future Generation Computer Systems, vol. 158, 2024',
      href: '#',
      member: [],
      authors: [
        { id: 4, documentID: 'a4', firstName: 'Wannida', lastName: 'Putthividhya', href: '', publications: [] },
        { id: 2, documentID: 'a2', firstName: 'Thapana', lastName: 'Boonchoo', href: '', publications: [] },
      ],
    },
    {
      id: 7,
      documentID: 'mock-p7',
      name: 'Comparative Study of LPWAN Technologies for Urban Environmental Monitoring',
      abstract: '',
      publishedIn: 'Sensors, MDPI, 2022',
      href: '#',
      member: [],
      authors: [
        { id: 1, documentID: 'a1', firstName: 'Krittika', lastName: 'Lertsawat', href: '', publications: [] },
        { id: 4, documentID: 'a4', firstName: 'Wannida', lastName: 'Putthividhya', href: '', publications: [] },
        { id: 3, documentID: 'a3', firstName: 'Alongkorn', lastName: 'Pimpin', href: '', publications: [] },
      ],
    },
  ] as Publication[],
};

export async function generateStaticParams() {
  try {
    const members = await find<Member>({
      path: MemberAPI.path,
      queryString: '',
      tags: [MemberAPI.validateTag],
    });
    return members.data?.map((m) => ({ id: m.id.toString() })) ?? [];
  } catch {
    return [];
  }
}

function memberQuery(id: string) {
  return qs.stringify({
    filters: { id },
    fields: ['firstName', 'lastName', 'researchInterest', 'email', 'gitHub'],
    populate: {
      profileImage: { fields: ['url'] },
      role: { fields: ['name'] },
      projects: {
        fields: ['name', 'shortDescription', 'updatedAt'],
        populate: {
          tags: { fields: ['name'] },
          contributors: {
            fields: ['firstName', 'lastName'],
            populate: { profileImage: { fields: ['url'] } },
          },
          collaborators: {
            fields: ['name', 'href'],
            populate: { profileImage: { fields: ['url'] } },
          },
        },
      },
      publications: {
        fields: ['name', 'href', 'abstract', 'publishedIn'],
        populate: { authors: { fields: ['firstName', 'lastName', 'href'] } },
      },
    },
  });
}

export default async function Layout({
  params,
}: {
  params: { id: string };
  tabs: React.ReactNode;
}) {
  let member: typeof mockMember | Member = mockMember;

  try {
    const members = await find<Member>({
      path: MemberAPI.path,
      queryString: memberQuery(params.id),
      tags: [MemberAPI.validateTag],
    });
    if ((members.data?.length ?? 0) > 0) {
      member = members.data![0];
    }
  } catch {
    // Strapi unavailable — show mock
  }

  const interests = member.researchInterest
    ?.split('\n')
    .map((s) => s.trim())
    .filter(Boolean) ?? [];

  // Build project cards
  const projectCards = (member.projects ?? []).map((project: Project) => {
    const tags: CardTag[] = (project.tags ?? []).map((t) => ({ name: t.name }));
    const contributors: CardContributor[] = (project.contributors ?? []).map((c: Member) => ({
      firstName: c.firstName,
      lastName: c.lastName,
      profileImageSrc: c.profileImage ? process.env.BACKEND_URL + c.profileImage.url : '',
      href: `/members/${c.id}/projects`,
    }));
    const collaborators: CardCollaborator[] = (project.collaborators ?? []).map((c) => ({
      name: c.name,
      profileImageSrc: c.profileImage ? process.env.BACKEND_URL + c.profileImage.url : '',
      href: c.href,
    }));
    return (
      <ProjectPreviewCard
        key={project.id}
        name={project.name}
        shortDescription={project.shortDescription}
        updatedDate={toUpdateDateString(project.updatedAt ?? '')}
        href={'/projects/' + project.id}
        tags={tags}
        contributors={contributors}
        collaborators={collaborators}
      />
    );
  });

  // Build publication cards
  const publicationCards = (member.publications ?? []).map((pub: Publication) => {
    const authors: PubilcationAuthor[] = (pub.authors ?? []).map((a) => ({
      firstName: a.firstName ?? '',
      lastName: a.lastName ?? '',
      href: a.href ?? '',
    }));
    return (
      <PublicationPreviewCard
        key={pub.id}
        name={pub.name}
        abstract={pub.abstract}
        publishedIn={pub.publishedIn}
        href={pub.href ?? ''}
        authors={authors}
      />
    );
  });

  return (
    <div
      className='min-h-screen w-full'
      style={{
        background: 'linear-gradient(122.47deg, #f9fafb 0%, #ffffff 50%, #eff6ff 100%)',
      }}
    >
      <div className='max-w-6xl mx-auto px-6 md:px-10 py-20'>
        {/* Profile hero */}
        <div className='flex flex-col items-center text-center mb-20'>
          <div className='relative w-40 h-40 rounded-full border-4 border-white shadow-lg overflow-hidden mb-6 shrink-0'>
            {member.profileImage ? (
              <Image
                src={process.env.BACKEND_URL + (member.profileImage as Member['profileImage']).url}
                alt={`${member.firstName} ${member.lastName}`}
                fill
                className='object-cover object-top'
              />
            ) : (
              <div className='w-full h-full bg-gradient-to-br from-[#a2f4fd] to-[#8ec5ff] flex items-center justify-center'>
                <span className='text-white text-5xl font-bold select-none'>
                  {member.firstName[0]}
                </span>
              </div>
            )}
          </div>

          <h1 className='text-4xl font-bold text-[#101828] mb-1'>
            {member.firstName} {member.lastName}
          </h1>

          {member.role?.name && (
            <p className='text-[#0092b8] font-semibold text-lg mb-5'>
              {member.role.name}
            </p>
          )}

          <div className='flex items-center gap-3 mb-10'>
            {member.email ? (
              <a
                href={`mailto:${member.email}`}
                className='w-10 h-10 rounded-full bg-white shadow-sm border border-[#f3f4f6] flex items-center justify-center hover:bg-[#ecfeff] hover:border-[#0092b8] transition-colors'
              >
                <Mail className='w-4 h-4 text-[#0092b8]' />
              </a>
            ) : (
              <span className='w-10 h-10 rounded-full bg-[#f9fafb] border border-[#f3f4f6] flex items-center justify-center'>
                <Mail className='w-4 h-4 text-[#d1d5db]' />
              </span>
            )}
            {member.gitHub ? (
              <a
                href={member.gitHub}
                target='_blank'
                rel='noopener noreferrer'
                className='w-10 h-10 rounded-full bg-white shadow-sm border border-[#f3f4f6] flex items-center justify-center hover:bg-[#ecfeff] hover:border-[#0092b8] transition-colors'
              >
                <Github className='w-4 h-4 text-[#0092b8]' />
              </a>
            ) : (
              <span className='w-10 h-10 rounded-full bg-[#f9fafb] border border-[#f3f4f6] flex items-center justify-center'>
                <Github className='w-4 h-4 text-[#d1d5db]' />
              </span>
            )}
          </div>

          {interests.length > 0 && (
            <div className='max-w-2xl'>
              <p className='text-xs font-semibold text-[#9ca3af] uppercase tracking-widest mb-4'>
                Research Interests
              </p>
              <div className='flex flex-wrap justify-center gap-2'>
                {interests.map((interest, i) => (
                  <span
                    key={i}
                    className='bg-[#ecfeff] text-[#0092b8] text-sm font-medium px-4 py-1.5 rounded-full'
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Projects section */}
        <div className='mb-20'>
          <div className='flex items-baseline justify-between mb-8'>
            <h2 className='text-[30px] font-bold text-[#101828]'>Projects</h2>
            {projectCards.length > 0 && (
              <span className='text-sm text-[#6a7282]'>{projectCards.length} project{projectCards.length !== 1 ? 's' : ''}</span>
            )}
          </div>
          {projectCards.length > 0 ? (
            <>
              <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                {projectCards.slice(0, 6)}
              </div>
              {projectCards.length > 6 && (
                <p className='mt-6 text-sm font-semibold text-[#0092b8]'>
                  +{projectCards.length - 6} more project{projectCards.length - 6 !== 1 ? 's' : ''} not shown
                </p>
              )}
            </>
          ) : (
            <EmptyState
              icon={<svg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'><path d='M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z'/></svg>}
              title='No projects yet'
              description='Projects this member contributed to will appear here.'
            />
          )}
        </div>

        {/* Publications section */}
        <div className='mb-20'>
          <div className='flex items-baseline justify-between mb-8'>
            <h2 className='text-[30px] font-bold text-[#101828]'>Publications</h2>
            {publicationCards.length > 0 && (
              <span className='text-sm text-[#6a7282]'>{publicationCards.length} publication{publicationCards.length !== 1 ? 's' : ''}</span>
            )}
          </div>
          {publicationCards.length > 0 ? (
            <>
              <ul className='divide-y divide-[#e5e7eb]'>
                {publicationCards.slice(0, 5)}
              </ul>
              {publicationCards.length > 5 && (
                <p className='mt-6 text-sm font-semibold text-[#0092b8]'>
                  +{publicationCards.length - 5} more publication{publicationCards.length - 5 !== 1 ? 's' : ''} not shown
                </p>
              )}
            </>
          ) : (
            <EmptyState
              icon={<svg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'><path d='M4 19.5A2.5 2.5 0 0 1 6.5 17H20'/><path d='M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z'/></svg>}
              title='No publications yet'
              description='Publications this member authored will appear here.'
            />
          )}
        </div>
      </div>
    </div>
  );
}
