import { StrapiData, query, urlBuilder } from '@/app/utils';
import qs from 'qs';
import Marquee from '../magicui/marquee';
import HightlightCard from '../HightlightCard';
import SectionError from '../SectionError';

type HighlightResponse = {
  name: string;
  updatedAt: string;
  images: { data: Array<StrapiData<{ url: string }>> };
};

export default async function Highlight() {
  const { data, error } = await query<HighlightResponse>({
    url: urlBuilder(
      '/api/galleries',
      qs.stringify({
        filters: {
          name: 'homeHightlight',
        },
        sort: ['updatedAt:desc'],
        fields: ['name', 'updatedAt'],
        populate: {
          images: {
            fields: ['url'],
          },
        },
      })
    ),
    tags: ['hightlight'],
  });

  if (error) return <SectionError name='highlight' />;

  return (
    <div className='h-screen w-full flex flex-col justify-center items-center bg-[#f1f9fd]'>
      <div className='text-black font-normal mb-20 text-center'>
        <h1 className='text-4xl'>Header Here</h1>
        <p className='text-xl'>Description Here</p>
      </div>
      <Marquee className='[--duration:20s] w-full'>
        {data[0].attributes.images.data.map(({ attributes }, index) => (
          <HightlightCard
            key={`highlight-${index}`}
            imageSrc={process.env.BACKEND_URL + attributes.url}
          />
        ))}
      </Marquee>
    </div>
  );
}
