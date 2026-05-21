interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const EmptyState: React.FunctionComponent<EmptyStateProps> = ({ icon, title, description }) => {
  return (
    <div className='flex flex-col items-center justify-center py-24 text-center'>
      <div className='w-16 h-16 rounded-full bg-[#ecfeff] flex items-center justify-center mb-5 text-[#0092b8]'>
        {icon}
      </div>
      <h3 className='text-lg font-semibold text-[#101828] mb-2'>{title}</h3>
      <p className='text-sm text-[#6a7282] max-w-xs'>{description}</p>
    </div>
  );
};

export default EmptyState;
