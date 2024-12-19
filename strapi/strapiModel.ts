export type StrapiData<T extends object | string> = {
  data: Array<T>;
};

export type StrapiImageData = {
  name: string;
  url: string;
};

export type StrapiError = {
  status: string;
  name: string;
  message: string;
};

export type StrapiResponse<T extends object> = {
  data: Array<T> | null;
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

type BaseStrapiFields = {
  id: number;
  documentId: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
};

export type Gallery = BaseStrapiFields & {
  id: number;
  name: string;
  images: StrapiData<StrapiImageData>;
};

export type Blog = BaseStrapiFields & {
  name: string;
  shortDescription: string;
  coverImage: StrapiImageData;
  content: string;
  authors: StrapiData<Member>;
};

export type Role = BaseStrapiFields & {
  name: string;
  group: 'professor' | 'graduate_student' | 'ungraduate_student';
  priority: 'priority-1' | 'priority-2' | 'priority-3';
};

export type Author = BaseStrapiFields & {
  firstName: string;
  lastName: string;
  href: string;
  publications: StrapiData<Publication>;
};

export type Publication = BaseStrapiFields & {
  name: string;
  href: string;
  abstract: string;
  members: StrapiData<Member>;
  authors: StrapiData<Author>;
  publishedIn: string;
};

export type Member = BaseStrapiFields & {
  firstName: string;
  lastName: string;
  profileImage: StrapiImageData;
  projects: StrapiData<Project>;
  publications: StrapiData<Publication>;
  email: string;
  gitHub: string;
  researchInterest: string;
  role: StrapiData<Role>;
  blogs: StrapiData<Blog>;
};

export type Tag = BaseStrapiFields & {
  name: string;
  projects: StrapiData<Project>;
};

export type Project = BaseStrapiFields & {
  name: string;
  shortDescription: string;
  content: string;
  contributors: StrapiData<Member>;
  tags: StrapiData<Tag>;
  collaborators: StrapiData<Collaborator>;
};

export type Collaborator = BaseStrapiFields & {
  name: string;
  profileImage: string;
  project: StrapiData<Project>;
  href: string;
};
