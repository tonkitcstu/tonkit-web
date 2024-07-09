import MemberBox from '@/components/MemberBox';

interface SearchParamsProps {
  searchParams?: {
    page?: string;
    query?: string;
  };
}

const Member = async ({ searchParams }: Readonly<SearchParamsProps>) => {
  const query = searchParams?.query ?? '';
  const currentPage = Number(searchParams?.page) || 1;

  return (
    <div>
      <MemberBox query={query} currentPage={currentPage}></MemberBox>
    </div>
  );
};

export default Member;
