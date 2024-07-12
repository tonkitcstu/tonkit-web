import { ErrorBoundary } from 'react-error-boundary';
import Error from './error';

export default function ActivityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div>{children}</div>;
}
