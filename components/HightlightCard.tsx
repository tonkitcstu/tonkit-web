import Image from 'next/image';

interface HightlightCardProps {
  imageSrc: string;
}

const HightlightCard: React.FunctionComponent<HightlightCardProps> = (
  props
) => {
  return (
    <div className='m-4 rounded-lg overflow-hidden'>
      <Image
        src={props.imageSrc}
        alt='@tonkit'
        width={700}
        height={475}
        className='max-w-full h-auto'
      />
    </div>
  );
};

export default HightlightCard;
