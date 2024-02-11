import Image from 'next/image'

interface PreviewCardProps extends React.PropsWithChildren {
  Name: string,
  ImageSrc: string,
  ShortDescription: string,
}

const PreviewCard: React.FunctionComponent<PreviewCardProps> = (props) => {
  return (
    <div className='flex-col w-96 m-7 overflow-hidden rounded-lg shadow-lg'>
      <Image
        src={props.ImageSrc}
        width={500}
        height={500}
        alt='Image of preview card'
        className='max-h-52'
      />
      <div className='flex-col pr-3 pl-3 pt-4 pb-6 text-wrap border-2 border-gray-300 border-t-transparent rounded-b-lg'>
        <h1 className='text-lg'>{props.Name}</h1>
        <p className='text-lg text-gray-500 line-clamp-3'>{props.ShortDescription}</p>
      </div>
    </div>
  )
}

export default PreviewCard;
