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

type BaseStrapiField = {
  id: number;
  documentID: string;
  createdAt?: string;
  updatedAt?: string;
  publishedAt?: string;
};

export type Blog = BaseStrapiField & {
  name: string;
  shortDescription: string;
  coverImage: StrapiImageData;
  content: string;
  authors: StrapiData<Author>;
};

export type Role = BaseStrapiField & {
  name: string;
  group: 'professor' | 'graduate_student' | 'ungraduate_student';
  priority: 'priority-1' | 'priority-2' | 'priority-3' | 'priority-4';
};

export type Author = BaseStrapiField & {
  firstName: string;
  lastName: string;
  href: string;
  publications: StrapiData<Publication>;
};

export type Publication = BaseStrapiField & {
  name: string;
  href: string;
  abstract: string;
  members: StrapiData<Member>;
  authors: StrapiData<Author>;
  publishedIn: string;
};

export type Member = BaseStrapiField & {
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

export type Tag = BaseStrapiField & {
  name: string;
  projects: StrapiData<Project>;
};

export type Project = BaseStrapiField & {
  name: string;
  shortDescription: string;
  content: string;
  contributors: StrapiData<Member>;
  tags: StrapiData<Tag>;
  collaborators: StrapiData<Collaborator>;
};

export type Collaborator = BaseStrapiField & {
  name: string;
  profileImage: string;
  project: StrapiData<Project>;
  href: string;
};
