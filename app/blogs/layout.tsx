import { ErrorBoundary } from 'react-error-boundary';
import Error from './error';
import CustomBreadcrumb from '@/components/CustomBreadcrumb';

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className='mt-10 flex justify-center items-center'>{children}</div>
  );
}
