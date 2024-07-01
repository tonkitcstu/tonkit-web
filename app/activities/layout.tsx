import { ErrorBoundary } from "next/dist/client/components/error-boundary"
import Error from "./error"

export default function ActivityLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div>
      <ErrorBoundary fallback={<Error />}>
        {children}
      </ErrorBoundary>
    </div>
  )
}
