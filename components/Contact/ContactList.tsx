import ContactItem from './Contact';

const ContactList = () => {
  const ContactData = [
    { title: 'TONKIT LAB', email: 'sample@gmail.com' },
    { title: 'CSTU', email: 'sample@gmail.com' },
    { title: 'MASTER’S DEGREE', email: 'sample@gmail.com' },
  ];

  return (
    <section className='flex flex-col'>
      {ContactData.map((data, index) => (
        <ContactItem key={index} title={data.title} email={data.email} />
      ))}
    </section>
  );
};

export default ContactList;
