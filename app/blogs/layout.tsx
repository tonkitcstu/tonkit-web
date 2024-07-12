import { ErrorBoundary } from 'react-error-boundary';
import Error from './error';

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className='mt-10 flex justify-center'>{children}</div>;
}
