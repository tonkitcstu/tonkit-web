import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export interface Tag {
  name: string;
}

export interface Collaborator {
  name: string;
  profileImageSrc: string;
  href: string;
}

export interface Contributor {
  firstName: string;
  lastName: string;
  profileImageSrc: string;
  href: string;
}

interface ProjectPreviewCardProps {
  name: string;
  shortDescription: string;
  updatedDate: string;
  href: string;
  contributors: Contributor[];
  collaborators: Collaborator[];
  tags: Tag[];
  imageSrc?: string;
}

const ProjectPreviewCard: React.FunctionComponent<ProjectPreviewCardProps> = (
  props
) => {
  const avatars = props.contributors.slice(0, 4);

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
        {/* Title */}
        <h3 className='text-lg font-bold leading-7 text-[#101828] mb-2 line-clamp-2'>
          {props.name}
        </h3>

        {/* Description */}
        <p className='text-sm leading-[22.75px] text-[#4a5565] line-clamp-2 mb-3'>
          {props.shortDescription}
        </p>

        {/* Tags */}
        <div className='flex flex-wrap gap-1.5 mb-auto'>
          {props.tags.map((tag, i) => (
            <span
              key={i}
              className='bg-[#ecfeff] text-[#0092b8] text-xs font-medium px-2.5 py-0.5 rounded-full'
            >
              {tag.name}
            </span>
          ))}
        </div>

        {/* Footer row */}
        <div className='flex items-center justify-between mt-4 pt-3 border-t border-[#f3f4f6]'>
          {/* Stacked contributor avatars */}
          <div className='flex items-center gap-2'>
            {avatars.length > 0 && (
              <div className='flex'>
                {avatars.map((contributor, i) => (
                  <div
                    key={i}
                    className='relative w-6 h-6 rounded-full border-[1.8px] border-white overflow-hidden bg-gray-200'
                    style={{ marginLeft: i === 0 ? 0 : -8, zIndex: i }}
                  >
                    {contributor.profileImageSrc ? (
                      <Image
                        src={contributor.profileImageSrc}
                        alt={`${contributor.firstName} ${contributor.lastName}`}
                        fill
                        className='object-cover'
                      />
                    ) : (
                      <div className='w-full h-full bg-gradient-to-br from-[#a2f4fd] to-[#8ec5ff]' />
                    )}
                  </div>
                ))}
              </div>
            )}
            {props.contributors.length > 0 && (
              <span className='text-xs text-[#6a7282]'>
                {props.contributors.length}
              </span>
            )}
          </div>

          {/* View link */}
          <div className='flex items-center gap-1 text-xs font-medium text-[#0092b8]'>
            View
            <ArrowRight className='w-3 h-3' />
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProjectPreviewCard;
