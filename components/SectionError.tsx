'use client';
import Image from 'next/image';
import { withBasePath } from '@/lib/base-path';

export default function SectionError({ name }: { name: string }) {
  return (
    <div className='w-full text-center  p-10'>
      <Image
        src={withBasePath('/images/icon-disabled.svg')}
        alt='icon-error'
        width={92}
        height={75}
        className='mx-auto'
      />
      <p className='mt-10 text-gray-300 whitespace-pre'>
        {`There was an error loading ${name} section.\n Please `}
        <u className='font-semibold'>refresh your browser</u>
      </p>
    </div>
  );
}
