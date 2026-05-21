import CollaboratorCard from '@/components/CollaboratorCard';
import * as qs from 'qs';
import { ReactElement, Suspense } from 'react';
import Loader from '@/components/Loader';
import { find, CollaboratorAPI } from '../strapi/api';
import { Collaborator } from '../strapi/response';

// Community event images — sourced from Figma, expire after 7 days. Replace with permanent CDN URLs.
const communityImages = [
  'https://www.figma.com/api/mcp/asset/cb46d2fc-072e-444b-904e-8a2a060a8e60',
  'https://www.figma.com/api/mcp/asset/5372c81d-8d13-457d-80ea-d1dd0487f208',
  'https://www.figma.com/api/mcp/asset/59ee6e33-9524-44c7-ba8c-359797f0635b',
  'https://www.figma.com/api/mcp/asset/930d7bdc-b460-4a6e-9933-b7b60de5e60b',
];

function collaboratorQuery() {
  const query = qs.stringify({
    sort: ['updatedAt:desc'],
    fields: ['name', 'href'],
    populate: {
      profileImage: {
        fields: ['url'],
      },
    },
  });
  return query;
}

const Home = async () => {
  const collaborators = await find<Collaborator>({
    path: CollaboratorAPI.path,
    queryString: collaboratorQuery(),
    tags: [CollaboratorAPI.validateTag],
  });

  const collaboratorCards: ReactElement[] = [];
  collaborators.data?.forEach(function (collaborator) {
    collaboratorCards.push(
      <CollaboratorCard
        key={collaborator.id}
        name={collaborator.name}
        href={collaborator.href ?? ''}
        profileImageSrc={
          collaborator.profileImage
            ? process.env.BACKEND_URL + collaborator.profileImage.url
            : ''
        }
      />
    );
  });

  return (
    <div className='flex flex-col items-center'>
      {/* Hero */}
      <div className='relative w-full h-screen flex items-center justify-center overflow-hidden'>
        {/* Top-right gradient blob */}
        <div className='absolute top-[29px] right-[29px] w-[486px] h-[486px] flex items-center justify-center pointer-events-none'>
          <div
            className='rounded-full blur-[32px]'
            style={{
              width: 397,
              height: 397,
              background: 'linear-gradient(135deg, #a2f4fd 0%, #8ec5ff 100%)',
              opacity: 0.12,
              transform: 'rotate(15deg)',
            }}
          />
        </div>
        {/* Bottom-left gradient blob */}
        <div className='absolute bottom-[35px] left-[35px] w-[474px] h-[474px] flex items-center justify-center pointer-events-none'>
          <div
            className='rounded-full blur-[32px]'
            style={{
              width: 399,
              height: 399,
              background: 'linear-gradient(135deg, #bedaff 0%, #53eafd 100%)',
              opacity: 0.11,
              transform: 'rotate(-12deg)',
            }}
          />
        </div>

        {/* Center content */}
        <div className='relative z-10 flex flex-col items-center text-center px-6'>
          <h1
            className='font-bold leading-none bg-clip-text text-transparent text-7xl md:text-[96px]'
            style={{
              backgroundImage:
                'linear-gradient(90deg, #00ddff 0%, #37c2e8 54%, #47f7bf 100%)',
            }}
          >
            TONKIT
          </h1>
          <p
            className='mt-6 text-base md:text-xl font-semibold max-w-2xl'
            style={{ color: '#364153' }}
          >
            The Internet of Things, cloud, Networking and knowledge using
            Information Technology Lab
          </p>
        </div>
      </div>

      {/* Community */}
      <div className='bg-white w-full py-24'>
        <div className='max-w-5xl mx-auto px-6 flex flex-col items-center'>
          <h2
            className='text-3xl md:text-[36px] font-bold text-center leading-tight mb-10'
            style={{ color: '#101828' }}
          >
            At <span style={{ color: '#0092b8' }}>TONKIT</span>, everything
            becomes possible
            <br />
            through the power of our community.
          </h2>
        </div>

        {/* Full-width marquee carousel */}
        <div
          className='group relative overflow-hidden mb-10'
          style={{
            maskImage:
              'linear-gradient(to right, transparent, white 8%, white 92%, transparent)',
          }}
        >
          <div className='flex gap-4'>
            {/* Set 1 */}
            <div
              className='flex gap-4 shrink-0 animate-marquee group-hover:[animation-play-state:paused]'
              style={
                {
                  '--gap': '1rem',
                  '--duration': '18s',
                } as React.CSSProperties
              }
            >
              {communityImages.map((src, i) => (
                <div
                  key={i}
                  className='relative flex-none w-[280px] md:w-[320px] h-[200px] md:h-[256px] rounded-2xl overflow-hidden shadow-md'
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={`Community event ${i + 1}`}
                    className='absolute inset-0 w-full h-full object-cover'
                  />
                </div>
              ))}
            </div>
            {/* Set 2 — duplicate for seamless loop */}
            <div
              aria-hidden='true'
              className='flex gap-4 shrink-0 animate-marquee group-hover:[animation-play-state:paused]'
              style={
                {
                  '--gap': '1rem',
                  '--duration': '18s',
                } as React.CSSProperties
              }
            >
              {communityImages.map((src, i) => (
                <div
                  key={i}
                  className='relative flex-none w-[280px] md:w-[320px] h-[200px] md:h-[256px] rounded-2xl overflow-hidden shadow-md'
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt=''
                    className='absolute inset-0 w-full h-full object-cover'
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className='max-w-5xl mx-auto px-6 flex flex-col items-center'>
          <p
            className='text-center text-sm md:text-base font-normal leading-relaxed max-w-2xl'
            style={{ color: '#4a5565' }}
          >
            This is why <span className='font-semibold'>TONKIT</span> is more
            than a laboratory, an architecture, or even an ecosystem.{' '}
            <span className='font-semibold'>TONKIT</span> is a community. A
            place where questions are welcomed, opportunities emerge, and
            friendships form. Developers and designers meet here, as do
            beginners and experts.
          </p>
        </div>
      </div>

      {/* Collaborators */}
      <Suspense fallback={<Loader />} />
      <div
        className='w-full py-24 px-6 flex flex-col items-center text-center'
        style={{
          background:
            'linear-gradient(to bottom, rgba(236, 254, 255, 0.5), white)',
        }}
      >
        <h2
          className='text-3xl md:text-[36px] font-bold bg-clip-text text-transparent'
          style={{
            backgroundImage: 'linear-gradient(to right, #00b8db, #155dfc)',
          }}
        >
          OUR COLLABORATORS
        </h2>
        <div
          className='mt-3 mb-16 h-1 w-24 rounded-full'
          style={{
            backgroundImage: 'linear-gradient(to right, #00d3f2, #2b7fff)',
          }}
        />
        <div className='grid grid-cols-3 md:grid-cols-5 gap-6 md:gap-10 items-center max-w-3xl'>
          {collaboratorCards}
        </div>
      </div>
    </div>
  );
};

export default Home;
