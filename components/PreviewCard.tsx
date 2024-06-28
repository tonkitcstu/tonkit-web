import Image from 'next/image'

interface PreviewCardProps {
  Name: string,
  ImageSrc: string,
  ShortDescription: string,
  UpdatedDate: string,
}

const PreviewCard: React.FunctionComponent<PreviewCardProps> = (props) => {
  return (
    <div className='relative w-80 h-[28rem] overflow-hidden rounded-lg shadow-lg'>
       <div className='relative h-48 w-full'>
          <Image
            src={props.ImageSrc}
            alt="some pic"
            layout="fill"
            objectFit="cover"
          />
        </div>

        <div className='pt-4  pl-4'>

      <time className='text-sm text-black-400'>{props.UpdatedDate}</time>
        </div>

      <div className='pr-4 pl-4 content-center border-1 border-gray-300 border-t-transparent rounded-b-lg'>
        <h1 className='text-xl font-bold text-black-700'>{props.Name}</h1>
        <p className='text-md text-black-600 line-clamp-3'>{props.ShortDescription}</p>
      </div>

        <h1 className='absolute bottom-0 left-0 p-4 text-blue-600'>Read more</h1>
    </div>
  )
}

export default PreviewCard;

