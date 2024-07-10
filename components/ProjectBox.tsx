import HorizontalPreviewCard from './HorizontalPreviewCard';

export interface Project {
  id: string;
  name: string;
  shortDescription: string;
  updatedDateString: string;
  href: string;
}

interface ProjectBoxProps {
  projects: Project[];
}

const ProjectBox = async ({ projects }: Readonly<ProjectBoxProps>) => {
  const projectComponents = [];
  for (let i = 0; i < projects.length; i++) {
    const p = projects[i];

    const id = projects[i].id;
    const name = p.name;
    const shortDescription = p.shortDescription;
    const updatedDateString = p.updatedDateString;
    const href = p.href;

    projectComponents.push(
      projectComponent(id, name, shortDescription, updatedDateString, href)
    );
  }

  const projectsBox = (
    <>
      {projectComponents.length > 0 ? (
        projectComponents
      ) : (
        <div>project not found</div>
      )}
    </>
  );
  return <>{projectsBox}</>;
};

function projectComponent(
  id: string,
  name: string,
  shortDescription: string,
  updatedDate: string,
  href: string
) {
  return (
    <HorizontalPreviewCard
      key={id}
      name={name}
      shortDescription={shortDescription}
      updatedDate={updatedDate}
      href={href}
    ></HorizontalPreviewCard>
  );
}

export default ProjectBox;
