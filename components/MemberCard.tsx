import Image from 'next/image';
import Link from 'next/link';
import { Mail, Github, Globe } from 'lucide-react';

interface MemberCardProps {
  firstName: string;
  lastName: string;
  profileImageSrc: string;
  role: string;
  href: string;
  email?: string;
  github?: string;
  website?: string;
}

const MemberCard: React.FunctionComponent<MemberCardProps> = (props) => {
  const initials =
    (props.firstName?.[0] ?? '') + (props.lastName?.[0] ?? '');

  return (
    <Link
      href={props.href}
      className='flex flex-col items-center bg-white border border-[rgba(243,244,246,0.5)] rounded-2xl shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] hover:shadow-md transition-shadow pt-8 pb-7 px-6'
    >
      {/* Circular photo */}
      <div className='relative w-32 h-32 rounded-full border-4 border-[#f3f4f6] overflow-hidden mb-5 shrink-0'>
        {props.profileImageSrc ? (
          <Image
            src={props.profileImageSrc}
            alt={`${props.firstName} ${props.lastName}`}
            fill
            className='object-cover object-top'
          />
        ) : (
          <div className='w-full h-full bg-gradient-to-br from-[#a2f4fd] to-[#8ec5ff] flex items-center justify-center'>
            <span className='text-white text-2xl font-bold select-none'>
              {initials}
            </span>
          </div>
        )}
      </div>

      {/* Name */}
      <h3 className='text-[18px] font-semibold text-center leading-snug text-[#1e2939] mb-1'>
        {props.firstName} {props.lastName}
      </h3>

      {/* Role */}
      <p className='text-sm text-center text-[#6a7282] mb-5'>{props.role}</p>

      {/* Social icon buttons */}
      <div className='flex items-center gap-3'>
        {props.email ? (
          <a
            href={`mailto:${props.email}`}
            onClick={(e) => e.stopPropagation()}
            className='w-9 h-9 rounded-full bg-[#f3f4f6] flex items-center justify-center hover:bg-[#e5e7eb] transition-colors'
          >
            <Mail className='w-4 h-4 text-[#6a7282]' />
          </a>
        ) : (
          <span className='w-9 h-9 rounded-full bg-[#f3f4f6] flex items-center justify-center'>
            <Mail className='w-4 h-4 text-[#d1d5db]' />
          </span>
        )}

        {props.github ? (
          <a
            href={props.github}
            target='_blank'
            rel='noopener noreferrer'
            onClick={(e) => e.stopPropagation()}
            className='w-9 h-9 rounded-full bg-[#f3f4f6] flex items-center justify-center hover:bg-[#e5e7eb] transition-colors'
          >
            <Github className='w-4 h-4 text-[#6a7282]' />
          </a>
        ) : (
          <span className='w-9 h-9 rounded-full bg-[#f3f4f6] flex items-center justify-center'>
            <Github className='w-4 h-4 text-[#d1d5db]' />
          </span>
        )}

        {props.website ? (
          <a
            href={props.website}
            target='_blank'
            rel='noopener noreferrer'
            onClick={(e) => e.stopPropagation()}
            className='w-9 h-9 rounded-full bg-[#f3f4f6] flex items-center justify-center hover:bg-[#e5e7eb] transition-colors'
          >
            <Globe className='w-4 h-4 text-[#6a7282]' />
          </a>
        ) : (
          <span className='w-9 h-9 rounded-full bg-[#f3f4f6] flex items-center justify-center'>
            <Globe className='w-4 h-4 text-[#d1d5db]' />
          </span>
        )}
      </div>
    </Link>
  );
};

export default MemberCard;
