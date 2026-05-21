import { type BlocksContent } from '@strapi/blocks-react-renderer';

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
  content: BlocksContent;
  authors: Array<Member>;
};

export type Role = BaseStrapiField & {
  name: string;
  group: 'professor' | 'graduate_student' | 'undergraduate_student' | 'alumni';
  rank: 'rank-1' | 'rank-2' | 'rank-3' | 'rank-4';
};

export type Publication = BaseStrapiField & {
  name: string;
  href: string;
  abstract: string;
  member: Array<Member>;
  authors: Array<PublicationAuthor>;
  publishedIn: string;
};

export type PublicationAuthor = BaseStrapiField & {
  firstName: string;
  lastName: string;
  href: string;
  publications: Array<Publication>;
};

export type Member = BaseStrapiField & {
  firstName: string;
  lastName: string;
  profileImage: StrapiImageData;
  projects: Array<Project>;
  publications: Array<Publication>;
  email: string;
  gitHub: string;
  researchInterest: string;
  role: Role;
  blogs: Array<Blog>;
};

export type Tag = BaseStrapiField & {
  name: string;
  projects: Array<Project>;
};

export type Project = BaseStrapiField & {
  name: string;
  shortDescription: string;
  content: BlocksContent;
  contributors: Array<Member>;
  tags: Array<Tag>;
  collaborators: Array<Collaborator>;
};

export type Collaborator = BaseStrapiField & {
  name: string;
  profileImage: StrapiImageData;
  project: Array<Project>;
  href: string;
};

export type CommunityImage = BaseStrapiField & {
  image: StrapiImageData;
};
