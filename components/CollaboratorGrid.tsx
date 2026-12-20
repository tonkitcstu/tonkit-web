import CollaboratorCard from './CollaboratorCard';

interface CollaboratorData {
  id: string | number;
  name: string;
  href: string;
  profileImageSrc: string;
}

interface CollaboratorGridProps {
  collaborators: CollaboratorData[];
}

const VISIBLE = 15; // 3 rows × 5 cols

const CollaboratorGrid: React.FunctionComponent<CollaboratorGridProps> = ({
  collaborators,
}) => {
  const visible = collaborators.slice(0, VISIBLE);
  const hiddenCount = collaborators.length - VISIBLE;

  return (
    <div className='w-full flex flex-col items-center'>
      <div className='relative w-full max-w-2xl'>
        <div className='grid grid-cols-3 gap-x-10 gap-y-8 md:grid-cols-4 md:gap-x-16 lg:grid-cols-5 lg:gap-x-28 lg:gap-y-10'>
          {visible.map((c) => (
            <CollaboratorCard
              key={c.id}
              name={c.name}
              href={c.href}
              profileImageSrc={c.profileImageSrc}
            />
          ))}
        </div>

      </div>

      {hiddenCount > 0 && (
        <p className='mt-10 text-xl font-semibold tracking-wide text-[#0092b8]'>
          +{hiddenCount} more
        </p>
      )}
    </div>
  );
};

export default CollaboratorGrid;
