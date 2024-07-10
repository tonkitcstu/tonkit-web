import Link from 'next/link';
import Avartar from '@/components/Avartar';
import Tag from './Tag';

interface HorizontalPreviewCardProps {
  name: string;
  shortDescription: string;
  updatedDate: string;
  href: string;
}

const HorizontalPreviewCard: React.FunctionComponent<
  HorizontalPreviewCardProps
> = (props) => {
  return (
    <div className='border border-gray-100 w-[50rem] p-4 rounded-lg shadow-md'>
      <div className='flex flex-col justify-center'>
        <div className='w-[48rem] mb-1'>
          <Link
            href={props.href}
            className='text-2xl font-bold text-black-700 hover:underline underline-offset-4'
          >
            {props.name}
          </Link>
          <p className='text-md text-black-600 line-clamp-3'>
            {props.shortDescription}
          </p>
        </div>
        <time className='text-sm text-black-400 mb-4'>
          last update: {props.updatedDate}
        </time>

        <ul className='flex flex-row flex-wrap gap-2 mb-4'>
          <Tag href='' name='Golang' />
          <Tag href='' name='AI' />
          <Tag href='' name='Datascience' />
          <Tag href='' name='Golang' />
          <Tag href='' name='Golang' />
          <Tag href='' name='More 100+' />
        </ul>

        <h4>Contributors</h4>
        <ul className='flex -space-x-4 rtl:space-x-reverse'>
          <Avartar
            firstName='Hello'
            lastName='he'
            href='https://github.com/'
            imageSrc='http://54.169.88.186:1337/uploads/Mask_group_5_00b951c28e.svg'
          ></Avartar>
          <Avartar
            firstName='Hello'
            lastName='he'
            href='https://github.com/'
            imageSrc='http://54.169.88.186:1337/uploads/Mask_group_5_00b951c28e.svg'
          ></Avartar>
          <Avartar
            firstName='Hello'
            lastName='he'
            href='https://github.com/'
            imageSrc='http://54.169.88.186:1337/uploads/Mask_group_5_00b951c28e.svg'
          ></Avartar>
          <Avartar
            firstName='Hello'
            lastName='he'
            href='https://github.com/'
            imageSrc='http://54.169.88.186:1337/uploads/Mask_group_5_00b951c28e.svg'
          ></Avartar>
          <Avartar
            firstName='Hello'
            lastName='he'
            href='https://github.com/'
            imageSrc='http://54.169.88.186:1337/uploads/Mask_group_5_00b951c28e.svg'
          ></Avartar>
        </ul>
      </div>
    </div>
  );
};

export default HorizontalPreviewCard;
