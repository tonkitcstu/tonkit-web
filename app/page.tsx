import CollaboratorCard from '@/components/CollaboratorCard';
import { getCollaborators } from './utils';
import * as qs from 'qs';
import { Suspense } from 'react';
import Loader from '@/components/Loader';
import Highlight from '@/components/Home/Highlight';

function customCollaboratorQuery() {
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

async function collaboratorCards() {
  const { data } = await getCollaborators(customCollaboratorQuery());
  const collaborators = [];
  for (let i = 0; i < data.length; i++) {
    const collaboratorAttr = data[i].attributes;

    const name = collaboratorAttr.name;
    const href = collaboratorAttr.href ?? '';
    const profileImageSrc =
      process.env.BACKEND_URL +
      collaboratorAttr.profileImage.data.attributes.url;

    collaborators.push(
      <CollaboratorCard
        name={name}
        href={href}
        profileImageSrc={profileImageSrc}
      />
    );
  }
  return collaborators;
}

const Home = async () => {
  const collaborators = await collaboratorCards();

  return (
    <div className='flex flex-col justify-center items-center'>
      <div className='flex flex-col justify-center items-center w-screen h-screen'>
        <div className='absolute flex flex-col items-center md:top-[28rem] top-[22rem] text-center'>
          <h1 className='w-fit text-7xl md:text-9xl font-light inline-block bg-gradient-to-r from-blue via-blue-500 to-green text-transparent bg-clip-text'>
            TONKIT
          </h1>
          <span className='text-sm md:text-lg font-light'>
            The Internet of Things, cloud, Networking and knowledge using.
            Information technology lab
          </span>
        </div>
      </div>
      <Suspense fallback={<Loader />}>
        <Highlight />
      </Suspense>
      <div className='bg-[#e7f5fc] w-full flex flex-col items-center justify-center p-20 text-center'>
        <div className='text-2xl md:text-4xl font-normal text-blue-700 pb-16'>
          OUR COLLABORATORS
        </div>
        <div className='grid grid-cols-3 gap-x-6 md:gap-x-36 gap-y-10 items-center max-w-3xl'>
          {collaborators}
        </div>
      </div>
    </div>
  );
};

export default Home;
