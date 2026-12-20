import Image from 'next/image';
import Link from 'next/link';
import { Mail, Github } from 'lucide-react';

interface MemberCardProps {
  firstName: string;
  lastName: string;
  profileImageSrc: string;
  role: string;
  href: string;
  email?: string;
  github?: string;
}

const MemberCard: React.FunctionComponent<MemberCardProps> = (props) => {
  const initials =
    (props.firstName?.[0] ?? '') + (props.lastName?.[0] ?? '');

  return (
    <div className='flex flex-col items-center bg-white border border-[rgba(243,244,246,0.5)] rounded-2xl shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] hover:shadow-md transition-shadow pt-5 sm:pt-8 pb-5 sm:pb-7 px-3 sm:px-6'>
      {/* Clickable profile area */}
      <Link href={props.href} className='flex flex-col items-center'>
        {/* Circular photo */}
        <div className='relative w-16 h-16 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-full border-4 border-[#f3f4f6] overflow-hidden mb-3 sm:mb-5 shrink-0'>
          {props.profileImageSrc ? (
            <Image
              src={props.profileImageSrc}
              alt={`${props.firstName} ${props.lastName}`}
              fill
              className='object-cover object-top'
            />
          ) : (
            <div className='w-full h-full bg-gradient-to-br from-[#a2f4fd] to-[#8ec5ff] flex items-center justify-center'>
              <span className='text-white text-base sm:text-2xl font-bold select-none'>
                {initials}
              </span>
            </div>
          )}
        </div>

        {/* Name */}
        <h3 className='text-xs sm:text-base lg:text-[18px] font-semibold text-center leading-snug text-[#1e2939] mb-1 hover:text-[#0092b8] transition-colors'>
          {props.firstName} {props.lastName}
        </h3>
      </Link>

      {/* Role */}
      <p className='text-xs sm:text-sm text-center text-[#6a7282] mb-3 sm:mb-5'>{props.role}</p>

      {/* Social icon buttons */}
      <div className='flex items-center gap-2 sm:gap-3'>
        {props.email ? (
          <a
            href={`mailto:${props.email}`}
            className='w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-[#f3f4f6] flex items-center justify-center hover:bg-[#ecfeff] transition-colors'
            title={props.email}
          >
            <Mail className='w-3 h-3 sm:w-4 sm:h-4 text-[#6a7282]' />
          </a>
        ) : (
          <span className='w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-[#f3f4f6] flex items-center justify-center'>
            <Mail className='w-3 h-3 sm:w-4 sm:h-4 text-[#d1d5db]' />
          </span>
        )}

        {props.github ? (
          <a
            href={props.github}
            target='_blank'
            rel='noopener noreferrer'
            className='w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-[#f3f4f6] flex items-center justify-center hover:bg-[#ecfeff] transition-colors'
            title='GitHub'
          >
            <Github className='w-3 h-3 sm:w-4 sm:h-4 text-[#6a7282]' />
          </a>
        ) : (
          <span className='w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-[#f3f4f6] flex items-center justify-center'>
            <Github className='w-3 h-3 sm:w-4 sm:h-4 text-[#d1d5db]' />
          </span>
        )}
      </div>
    </div>
  );
};

export default MemberCard;
