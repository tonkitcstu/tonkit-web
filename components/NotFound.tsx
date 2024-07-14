interface NotFoundProps {
  shortDescription: string;
}

const NotFound = async ({ shortDescription }: Readonly<NotFoundProps>) => {
  return (
    <div className='flex flex-col text-center'>
      <h1 className='text-9xl font-light inline-block text-blue'>404</h1>
      <h5 className='text-2xl font-normal'>{shortDescription}</h5>
    </div>
  );
};

export default NotFound;
