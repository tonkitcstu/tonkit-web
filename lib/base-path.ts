/**
 * URL prefix the site is served under, e.g. "/tonkit-web" on
 * tonkitcstu.github.io/tonkit-web. Empty when served from a domain root.
 * Set at build time via NEXT_PUBLIC_BASE_PATH (see next.config.js).
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/**
 * Prefix a root-relative asset path ("/images/x.png") with the base path.
 * next/link adds the base path to links by itself; images and plain <a>/<img>
 * tags do not, so asset paths go through this.
 */
export function withBasePath(path: string): string;
export function withBasePath(path: string | undefined): string | undefined;
export function withBasePath(path: string | undefined) {
  if (!path || !path.startsWith('/') || path.startsWith('//')) return path;
  if (BASE_PATH && path.startsWith(BASE_PATH + '/')) return path;
  return BASE_PATH + path;
}
