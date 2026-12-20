import { notFound } from 'next/navigation';
import ProjectList, { PAGE_SIZE } from '../../ProjectList';
import { getProjects } from '@/lib/content';

// Pages 2..N of the list, pre-built for static hosting (/projects/page/2/).
export const dynamicParams = false;

export function generateStaticParams() {
  const pageCount = Math.max(1, Math.ceil(getProjects().length / PAGE_SIZE));
  // Always include page 1 so the route is never empty (static export requires it).
  return Array.from({ length: pageCount }, (_, i) => ({ page: String(i + 1) }));
}

const Page = ({ params }: { params: { page: string } }) => {
  const page = Number(params.page);
  if (!Number.isInteger(page) || page < 1) notFound();
  return <ProjectList page={page} />;
};

export default Page;
