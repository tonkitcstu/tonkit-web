import HorizontalPreviewCard from './HorizontalPreviewCard';

export interface Paper {
  id: string;
  name: string;
  abstract: string;
  updatedDateString: string;
  href: string;
}

interface PaperBoxProps {
  papers: Paper[];
}

const PaperBox = async ({ papers }: Readonly<PaperBoxProps>) => {
  const paperComponents = [];
  for (let i = 0; i < papers.length; i++) {
    const p = papers[i];

    const id = papers[i].id;
    const name = p.name;
    const shortDescription = p.abstract;
    const updatedDateString = p.updatedDateString;
    const href = p.href;

    paperComponents.push(
      paperComponent(id, name, shortDescription, updatedDateString, href)
    );
  }

  const papersBox = (
    <>
      {paperComponents.length > 0 ? (
        paperComponents
      ) : (
        <div>paper not found</div>
      )}
    </>
  );
  return <>{papersBox}</>;
};

function paperComponent(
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

export default PaperBox;
