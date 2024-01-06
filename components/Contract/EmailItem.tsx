// components/EmailItem.tsx
import Image from 'next/image';
import EmailIcon from '../../public/images/email-icon.png';

interface EmailItemProps {
  title: string;
  email: string;
  className?: string;
}

const EmailItem: React.FC<EmailItemProps> = ({ title, email,className }) => {
  return (
    <div className={`flex flex-row ${className}`}>
      <div>
        <Image src={EmailIcon} alt='Email Icon' className="w-12 h-12 lg:w-[58px] lg:h-[58px]" />
      </div>
      <div className='pl-[23px]'>
        <h3 className='uppercase font-medium text-black text-[16px] lg:text-[28px]'>{title}</h3>
        <h4 className='text-[#495057] text-[15px] lg:text-[21px]'>{email}</h4>
      </div>
    </div>
  );
};

export default EmailItem;
