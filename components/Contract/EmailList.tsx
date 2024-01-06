import EmailItem from './EmailItem';

const EmailList = () => {
  const emailData = [
    { title: 'TONKIT LAB', email: 'sample@gmail.com' },
    { title: 'CSTU', email: 'sample@gmail.com', className: 'mt-11' },
    { title: 'MASTER’S DEGREE', email: 'sample@gmail.com', className: 'mt-11' },
  ];

  return (
    <section className='flex flex-col'>
      {emailData.map((data, index) => (
        <EmailItem key={index} className={data.className} title={data.title} email={data.email} />
      ))}
    </section>
  );
};

export default EmailList;
