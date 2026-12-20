import Image from 'next/image';
import Link from 'next/link';
import { CalendarDays, ArrowRight } from 'lucide-react';

interface BlogPreviewCardProps {
  name: string;
  imageSrc: string;
  shortDescription: string;
  updatedDate: string;
  href: string;
}

const BlogPreviewCard: React.FunctionComponent<BlogPreviewCardProps> = (
  props
) => {
  return (
    <Link
      href={props.href}
      className='group flex flex-col bg-white rounded-[14px] overflow-hidden shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] hover:shadow-xl transition-shadow'
    >
      {/* Cover image */}
      <div className='relative h-[176px] w-full shrink-0'>
        {props.imageSrc ? (
          <Image
            src={props.imageSrc}
            alt={props.name}
            fill
            className='object-cover'
          />
        ) : (
          <div className='absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200' />
        )}
      </div>

      {/* Content */}
      <div className='flex flex-col p-5 flex-1'>
        {/* Date */}
        <div className='flex items-center gap-2 mb-3'>
          <CalendarDays className='w-3.5 h-3.5 shrink-0 text-[#6a7282]' />
          <time className='text-xs text-[#6a7282]'>{props.updatedDate}</time>
        </div>

        {/* Title */}
        <h3 className='text-lg font-bold leading-7 text-[#101828] mb-2 line-clamp-2'>
          {props.name}
        </h3>

        {/* Description */}
        <p className='text-sm leading-[22.75px] text-[#4a5565] line-clamp-2 mb-auto'>
          {props.shortDescription}
        </p>

        {/* Read more */}
        <div className='flex items-center gap-1 text-sm font-medium text-[#0092b8] mt-6'>
          Read more
          <ArrowRight className='w-3.5 h-3.5' />
        </div>
      </div>
    </Link>
  );
};

export default BlogPreviewCard;
