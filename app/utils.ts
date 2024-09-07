export async function getBlogs(query: string) {
  const url = new URL('/api/blogs', process.env.BACKEND_URL);
  url.search = query;

  const res = await fetch(url.href, { next: { tags: ['blog'] } });
  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }
  return res.json();
}

export async function getProjects(query: string) {
  const url = new URL('/api/projects', process.env.BACKEND_URL);
  url.search = query;

  const res = await fetch(url.href, { next: { tags: ['project'] } });
  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }
  return res.json();
}

export async function getPublications(query: string) {
  const url = new URL('/api/publications', process.env.BACKEND_URL);
  url.search = query;

  const res = await fetch(url.href, { next: { tags: ['publication'] } });
  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }
  return res.json();
}

export async function getMembers(query: string) {
  const url = new URL('/api/members', process.env.BACKEND_URL);
  url.search = query;

  const res = await fetch(url.href, { next: { tags: ['member'] } });
  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }
  return res.json();
}

export async function getCollaborators(query: string) {
  const url = new URL('/api/collaborators', process.env.BACKEND_URL);
  url.search = query;

  const res = await fetch(url.href, { next: { tags: ['collaborator'] } });
  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }
  return res.json();
}

export const query = async <T extends object>({
  url,
  tags,
}: {
  url: URL;
  tags: Array<string>;
}): Promise<StrapiResponse<T>> => {
  const response = await fetch(url, { next: { tags } });
  // if (!response.ok) {
  //   const error: StrapiError = await response.json();
  //   throw error;
  // }
  return await response.json();
};

export const urlBuilder = (endpoint: string, query?: string) => {
  const url = new URL(endpoint, process.env.BACKEND_URL);
  if (query) {
    url.search = query;
  }
  return url;
};

type StrapiError = {
  status: string;
  name: string;
  message: string;
};

type StrapiResponse<T extends object> = {
  data: Array<StrapiData<T>>;
  meta?: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
  error?: StrapiError;
};

export type StrapiData<T extends object> = {
  id: number;
  attributes: T;
};
