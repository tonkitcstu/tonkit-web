import PreviewCard from '@/components/PreviewCard';

export interface Activity {
  id: string;
  name: string;
  imageSrc: string;
  shortDescription: string;
  updatedDateString: string;
  href: string;
}

interface ActivityBoxProps {
  activities: Activity[];
}

const ActivityBox = async ({ activities }: Readonly<ActivityBoxProps>) => {
  const activitieComponents = [];
  for (let i = 0; i < activities.length; i++) {
    const a = activities[i];
    activitieComponents.push(
      activityComponent(
        a.id,
        a.name,
        a.shortDescription,
        a.imageSrc,
        a.updatedDateString,
        a.href
      )
    );
  }

  const activitiesBox = (
    <>
      {activitieComponents.length > 0 ? (
        activitieComponents
      ) : (
        <div>activity not found</div>
      )}
    </>
  );

  return <>{activitiesBox}</>;
};

function activityComponent(
  id: string,
  name: string,
  shortDescription: string,
  imageSrc: string,
  updatedDate: string,
  href: string
) {
  return (
    <PreviewCard
      key={id}
      name={name}
      shortDescription={shortDescription}
      imageSrc={imageSrc}
      updatedDate={updatedDate}
      href={href}
    ></PreviewCard>
  );
}

export default ActivityBox;
