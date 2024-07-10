import Link from 'next/link';

interface TagProps {
  name: string;
  href: string;
}

const Tag: React.FunctionComponent<TagProps> = (props) => {
  return (
    <Link
      href={props.href}
      className='text-center w-fit bg-blue-300  text-white hover:bg-gray-200 rounded-2xl px-2'
    >
      <h4 className='inline-block p-1 text-[12px]'>{props.name}</h4>
    </Link>
  );
};

export default Tag;
