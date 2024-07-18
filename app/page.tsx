import CollaboratorCard from '@/components/CollaboratorCard';
import * as qs from 'qs';
import { getCollaborators } from './utils';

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

function collaboratorCard(name: string, href: string, profileImageSrc: string) {
  return (
    <CollaboratorCard
      name={name}
      href={href}
      profileImageSrc={profileImageSrc}
    />
  );
}

const Home = async () => {
  const { data } = await getCollaborators(customCollaboratorQuery());

  const collaborators = [];
  for (let i = 0; i < data.length; i++) {
    const collaboratorAttr = data[i].attributes;

    const name = collaboratorAttr.name;
    const href = collaboratorAttr.href ?? '';
    const profileImageSrc =
      process.env.BACKEND_URL +
      collaboratorAttr.profileImage.data.attributes.url;

    collaborators.push(collaboratorCard(name, href, profileImageSrc));
  }

  return (
    <div className='flex flex-col items-center justify-center'>
      <div className='flex flex-col justify-center items-center w-screen h-screen'>
        <div className='text-center w-fit h-fit top-[28rem] absolute'>
          <h1 className='text-7xl md:text-9xl font-light inline-block bg-gradient-to-r from-blue via-blue-500 to-green text-transparent bg-clip-text'>
            TONKIT
          </h1>
          <h5 className='text-md md:text-lg font-light'>
            The Internet of Things, cloud, Networking and knowledge using.
            Information technology lab
          </h5>
        </div>
      </div>

      <div className='bg-[#e7f5fc] w-full flex flex-col items-center justify-center p-20'>
        <div className='text-4xl font-normal text-blue-700 pb-16'>
          OUR COLLABORATORS
        </div>
        <div className='grid grid-cols-3 gap-x-10 md:gap-x-36 gap-y-10 items-center max-w-3xl'>
          {collaborators}
        </div>
      </div>
    </div>
  );
};

export default Home;
