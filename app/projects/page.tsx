import CustomPagination from '@/components/CustomPagination';
import EmptyState from '@/components/EmptyState';
import ProjectPreviewCard from '@/components/ProjectPreviewCard';
import { toUpdateDateString } from '@/lib/utils';
import { Suspense } from 'react';
import Loader from '@/components/Loader';
import { getProjects, paginate, toProjectCard } from '@/lib/content';

const PAGE_SIZE = 9;

interface SearchParamsProps {
  searchParams?: {
    page?: string;
    query?: string;
  };
}

const ProjectPage = ({ searchParams }: Readonly<SearchParamsProps>) => {
  const query = searchParams?.query ?? '';
  const currentPage = Number(searchParams?.page) || 1;

  const projects = paginate(getProjects(query), currentPage, PAGE_SIZE);

  const projectPreviewCards = projects.items.map((project) => {
    const card = toProjectCard(project);
    return (
      <ProjectPreviewCard
        key={project.slug}
        {...card}
        updatedDate={toUpdateDateString(card.date.toISOString())}
      />
    );
  });

  return (
    <div
      className='min-h-screen w-full'
      style={{
        background:
          'linear-gradient(130.94deg, #f9fafb 0%, #ffffff 50%, #eff6ff 100%)',
      }}
    >
      <div className='max-w-6xl mx-auto px-6 md:px-10 py-20'>
        <Suspense fallback={<Loader />}>
          {/* Page header */}
          <h1 className='text-5xl font-bold text-[#101828] mb-4'>Projects</h1>
          <p className='text-lg font-normal text-[#4a5565] mb-16'>
            Explore innovative research and development projects from TONKIT Lab.
          </p>

          {/* Grid */}
          {projectPreviewCards.length > 0 ? (
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16'>
              {projectPreviewCards}
            </div>
          ) : (
            <EmptyState
              icon={<svg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'><path d='M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z'/></svg>}
              title='No projects yet'
              description='Research projects will appear here once they are published.'
            />
          )}

          {/* Pagination */}
          {projects.items.length > 0 && (
            <div className='flex justify-center'>
              <CustomPagination
                currentPage={projects.page}
                pageCount={projects.pageCount}
              />
            </div>
          )}
        </Suspense>
      </div>
    </div>
  );
};

export default ProjectPage;
