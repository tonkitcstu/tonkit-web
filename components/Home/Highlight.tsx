import Marquee from '../magicui/marquee';

export default async function Highlight() {
  return (
    <div className='h-screen w-full flex flex-col justify-center items-center bg-[#f1f9fd]'>
      <div className='text-black font-normal mb-20 text-center'>
        <h1 className='text-4xl'>Header Here</h1>
        <p className='text-xl'>Description Here</p>
      </div>
      <Marquee className='[--duration:20s] w-full'></Marquee>
    </div>
  );
}
