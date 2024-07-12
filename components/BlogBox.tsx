import PreviewCard from '@/components/PreviewCard';

export interface Blog {
  id: string;
  name: string;
  imageSrc: string;
  shortDescription: string;
  updatedDateString: string;
  href: string;
}

interface BlogBoxProps {
  blogs: Blog[];
}

const BlogBox = async ({ blogs }: Readonly<BlogBoxProps>) => {
  const blogComponents = [];
  for (let i = 0; i < blogs.length; i++) {
    const a = blogs[i];
    blogComponents.push(
      blogComponent(
        a.id,
        a.name,
        a.shortDescription,
        a.imageSrc,
        a.updatedDateString,
        a.href
      )
    );
  }

  const blogsBox = (
    <>
      {blogComponents.length > 0 ? blogComponents : <div>blog not found</div>}
    </>
  );

  return <>{blogsBox}</>;
};

function blogComponent(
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

export default BlogBox;
