import Image from 'next/image';

interface HightlightCardProps {
  imageSrc: string;
}

const HightlightCard: React.FunctionComponent<HightlightCardProps> = (
  props
) => {
  return (
    <div className='relative w-[20rem] h-[10rem] lg:w-[60rem] lg:h-[30rem] rounded-lg overflow-hidden'>
      <Image
        src={props.imageSrc}
        alt='@tonkit'
        layout='fill'
        objectFit='cover'
      />
    </div>
  );
};

export default HightlightCard;
