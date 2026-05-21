import { StrapiResponse } from './response';

interface api {
  path: string;
  validateTag: string;
}

export const BlogAPI: api = {
  path: '/api/blogs',
  validateTag: 'blog',
};

export const ProjectAPI: api = {
  path: '/api/projects',
  validateTag: 'project',
};

export const MemberAPI: api = {
  path: '/api/members',
  validateTag: 'member',
};

export const PublicationAPI: api = {
  path: '/api/publications',
  validateTag: 'publication',
};

export const CollaboratorAPI: api = {
  path: '/api/collaborators',
  validateTag: 'collaborator',
};

export const CommunityImageAPI: api = {
  path: '/api/communityimages',
  validateTag: 'communityimage',
};

export async function find<T extends object>({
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
