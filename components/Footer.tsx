import Image from 'next/image';

const Footer = () => {
  return (
    <footer className='flex justify-center items-center max-h-20 bg-white h-20 w-screen py-10 md:my-0 shadow-[10px_-10px_10px_-10px_rgba(0,0,0,0.1)]'>
      <Image
        className='mx-6'
        src='/images/thammasat.svg'
        alt='No Image'
        width={202}
        height={41}
      />
      <h3 className='text-black hidden md:text md:inline-block'>
        Lecture Classroom 2 (LC.2), LC 109 TONKIT Room, Thammasat University
        (Rangsit Campus) 10120
      </h3>
    </footer>
  );
};

export default Footer;
