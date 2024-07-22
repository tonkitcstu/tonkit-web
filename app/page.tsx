import CollaboratorCard from '@/components/CollaboratorCard';
import { getCollaborators, getGalleries } from './utils';
import * as qs from 'qs';
import HightlightCard from '@/components/HightlightCard';
import Marquee from '@/components/magicui/marquee';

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

function customGalleryQuery(targetGallery: string) {
  const query = qs.stringify({
    filters: {
      name: targetGallery,
    },
    sort: ['updatedAt:desc'],
    fields: ['name', 'updatedAt'],
    populate: {
      images: {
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

async function hightlightCards() {
  const { data } = await getGalleries(customGalleryQuery('homeHightlight'));
  const galleries = [];
  for (let i = 0; i < data.length; i++) {
    const galleryAttr = data[i].attributes;

    if (galleryAttr.images) {
      for (let j = 0; j < galleryAttr.images.data.length; j++) {
        const imageSrc =
          process.env.BACKEND_URL + galleryAttr.images.data[j].attributes.url;
        galleries.push(<HightlightCard imageSrc={imageSrc} />);
      }
    }
  }
  return galleries;
}

const Home = async () => {
  const collaborators = await collaboratorCards();
  const hightlights = await hightlightCards();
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
      <div className='h-screen w-full flex flex-col justify-center items-center bg-[#f1f9fd]'>
        <div className='text-black font-normal mb-20 text-center'>
          <h1 className='text-4xl'>Header Here</h1>
          <p className='text-xl'>Description Here</p>
        </div>
        <Marquee className='[--duration:20s] w-full'>{hightlights}</Marquee>
      </div>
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
