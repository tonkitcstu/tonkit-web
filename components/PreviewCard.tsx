import Image from 'next/image'

interface PreviewCardProps extends React.PropsWithChildren {
  Name: string,
  ImageSrc: string,
  ShortDescription: string,
}

const PreviewCard: React.FunctionComponent<PreviewCardProps> = (props) => {
  return (
    <div>
      <Image
        src={props.ImageSrc}
        alt='Image of preview card'
      />
      <h1>props.ImageSrc</h1>
      <h1>props.ShortDescription</h1>
    </div>
  )
}

export default PreviewCard;
