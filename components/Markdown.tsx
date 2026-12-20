import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { cn } from '@/lib/utils';
import { withBasePath } from '@/lib/base-path';

/**
 * Renders markdown with no wrapper element, so it can be dropped into an
 * existing `prose` container (as the project and blog pages do).
 * Internal links use next/link; external links open in a new tab.
 */
export function MarkdownBody({ children }: { children: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        // eslint-disable-next-line @next/next/no-img-element
        img: ({ src, alt }) => <img src={withBasePath(src)} alt={alt ?? ''} />,
        a: ({ href = '', children }) =>
          href.startsWith('/') ? (
            <Link href={href}>{children}</Link>
          ) : (
            <a href={href} target='_blank' rel='noopener noreferrer'>
              {children}
            </a>
          ),
      }}
    >
      {children}
    </ReactMarkdown>
  );
}

/**
 * Markdown in a prose container styled with the page palette
 * (#101828 headings, #4a5565 text, #0092b8 accent). Used for member bios.
 */
export default function Markdown({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'prose prose-lg max-w-none',
        'prose-headings:font-bold prose-headings:text-[#101828]',
        'prose-p:text-[#4a5565] prose-li:text-[#4a5565] prose-strong:text-[#101828]',
        'prose-a:text-[#0092b8] prose-a:font-medium prose-a:no-underline hover:prose-a:underline',
        'prose-blockquote:border-l-[#0092b8] prose-blockquote:text-[#4a5565]',
        'prose-li:marker:text-[#0092b8] prose-img:rounded-2xl',
        className
      )}
    >
      <MarkdownBody>{children}</MarkdownBody>
    </div>
  );
}
