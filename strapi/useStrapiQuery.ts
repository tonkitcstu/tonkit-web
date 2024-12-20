import { StrapiResponse } from './strapiModel';

export default async function useStrapiQuery<T extends object>({
  path,
  queryString,
  tags,
}: {
  path: string;
  queryString: string;
  tags: Array<string>;
}): Promise<StrapiResponse<T>> {
  const url = new URL(path, process.env.BACKEND_URL);
  url.search = queryString;
  // TODO Improve error handling
  const response = await fetch(url, { next: { tags } });

  const json = await response.json();

  if (!response.ok) {
    throw new Error(json.error?.message || 'error');
  }

  return json;
}
