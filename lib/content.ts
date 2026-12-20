import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { z } from 'zod';
import { withBasePath } from './base-path';

/**
 * Markdown content layer.
 *
 * Every collection is a folder under `content/`. Each `.md` file is one entry:
 * YAML frontmatter holds structured fields, the markdown body holds rich content.
 * The file name (without `.md`) is the entry's slug and its URL segment.
 * Relations between entries (e.g. a project's contributors) are slugs.
 *
 * Frontmatter is validated with zod, so a typo in a content file fails the
 * build with a clear message instead of rendering a broken page.
 * See content/README.md for the fields of each collection.
 */

const CONTENT_DIR = path.join(process.cwd(), 'content');

type Entry<T> = T & { slug: string; body: string };

function parse<S extends z.ZodTypeAny>(file: string, schema: S) {
  const { data, content } = matter(fs.readFileSync(file, 'utf8'));
  const parsed = schema.safeParse(data);
  if (!parsed.success) {
    const issues = parsed.error.issues
      .map((i) => `  - ${i.path.join('.') || '(root)'}: ${i.message}`)
      .join('\n');
    throw new Error(
      `Invalid frontmatter in ${path.relative(process.cwd(), file)}:\n${issues}`
    );
  }
  return { data: parsed.data as z.infer<S>, body: content.trim() };
}

function loadCollection<S extends z.ZodTypeAny>(
  collection: string,
  schema: S
): Entry<z.infer<S>>[] {
  const dir = path.join(CONTENT_DIR, collection);
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith('.md') && !file.startsWith('_'))
    .map((file) => {
      const { data, body } = parse(path.join(dir, file), schema);
      return { ...data, slug: file.replace(/\.md$/, ''), body };
    });
}

// YAML turns an empty `key:` into null; treat that as "not set".
const optionalString = z
  .string()
  .nullish()
  .transform((v) => (v ? v : undefined));

/** A path under /public; returned with the site's base path applied. */
const assetPath = optionalString.transform((v) => withBasePath(v));

const stringList = z
  .array(z.string())
  .nullish()
  .transform((v) => v ?? []);

const byDateDesc = (a: { date: Date }, b: { date: Date }) =>
  b.date.getTime() - a.date.getTime();

/** Case-insensitive "contains" over the given fields, like Strapi's $containsi. */
function matches(query: string, ...fields: (string | undefined)[]) {
  const q = query.trim().toLowerCase();
  return !q || fields.some((f) => f?.toLowerCase().includes(q));
}

/** Fail the build if an entry references a slug that has no file. */
function checkRefs(
  collection: string,
  entries: { slug: string }[],
  field: string,
  target: string,
  refs: (e: any) => string[],
  valid: Set<string>
) {
  for (const e of entries) {
    for (const ref of refs(e)) {
      if (!valid.has(ref)) {
        throw new Error(
          `content/${collection}/${e.slug}.md: ${field} "${ref}" does not match any file in content/${target}/`
        );
      }
    }
  }
}

const slugsOf = (collection: string) =>
  new Set(
    fs.existsSync(path.join(CONTENT_DIR, collection))
      ? fs
          .readdirSync(path.join(CONTENT_DIR, collection))
          .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
          .map((f) => f.replace(/\.md$/, ''))
      : []
  );

export function paginate<T>(items: T[], page: number, pageSize: number) {
  const pageCount = Math.ceil(items.length / pageSize);
  const current = Math.min(Math.max(1, page), Math.max(1, pageCount));
  return {
    items: items.slice((current - 1) * pageSize, current * pageSize),
    page: current,
    pageCount,
  };
}

/* ------------------------------------------------------------------ */
/* Members                                                             */
/* ------------------------------------------------------------------ */

export const MEMBER_GROUPS = [
  'professor',
  'graduate_student',
  'undergraduate_student',
  'alumni',
] as const;

export type MemberGroup = (typeof MEMBER_GROUPS)[number];

const memberSchema = z.object({
  firstName: z.string(),
  lastName: z.string(),
  role: optionalString,
  /** Section on /members. Leave empty to keep the profile page but not list it. */
  group: z.enum(MEMBER_GROUPS).nullish(),
  /** Sort order within the group, lowest first. */
  order: z.number().default(999),
  /** Path under /public, e.g. /images/members/jane-doe.jpg */
  image: assetPath,
  email: optionalString,
  github: optionalString,
  researchInterests: stringList,
});

export type Member = Entry<z.infer<typeof memberSchema>>;

export function getMembers(): Member[] {
  const rank = (m: Member) =>
    m.group ? MEMBER_GROUPS.indexOf(m.group) : MEMBER_GROUPS.length;
  return loadCollection('members', memberSchema).sort(
    (a, b) =>
      rank(a) - rank(b) ||
      a.order - b.order ||
      a.firstName.localeCompare(b.firstName)
  );
}

export function getMember(slug: string): Member | undefined {
  return getMembers().find((m) => m.slug === slug);
}

export function memberHref(slug: string) {
  return `/members/${slug}`;
}

/** Resolve member slugs to the shape the avatar/contributor components use. */
export function resolveMembers(slugs: string[]) {
  const bySlug = new Map(getMembers().map((m) => [m.slug, m]));
  return slugs.flatMap((slug) => {
    const m = bySlug.get(slug);
    if (!m) return [];
    return [
      {
        slug,
        firstName: m.firstName,
        lastName: m.lastName,
        profileImageSrc: m.image ?? '',
        href: memberHref(slug),
      },
    ];
  });
}

/* ------------------------------------------------------------------ */
/* Collaborators                                                       */
/* ------------------------------------------------------------------ */

const collaboratorSchema = z.object({
  name: z.string(),
  href: optionalString,
  /** Logo, path under /public. */
  image: assetPath,
  /** Position on the home page, lowest first. */
  order: z.number().default(999),
});

export type Collaborator = Entry<z.infer<typeof collaboratorSchema>>;

export function getCollaborators(): Collaborator[] {
  return loadCollection('collaborators', collaboratorSchema).sort(
    (a, b) => a.order - b.order || a.name.localeCompare(b.name)
  );
}

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

const projectSchema = z.object({
  name: z.string(),
  shortDescription: z.string(),
  /** Last-updated date; lists are sorted newest first. */
  date: z.coerce.date(),
  tags: stringList,
  /** Member slugs (file names in content/members). */
  contributors: stringList,
  /** Collaborator slugs (file names in content/collaborators). */
  collaborators: stringList,
});

export type Project = Entry<z.infer<typeof projectSchema>>;

export function getProjects(query = ''): Project[] {
  const all = loadCollection('projects', projectSchema);
  checkRefs(
    'projects',
    all,
    'contributor',
    'members',
    (p: Project) => p.contributors,
    slugsOf('members')
  );
  checkRefs(
    'projects',
    all,
    'collaborator',
    'collaborators',
    (p: Project) => p.collaborators,
    slugsOf('collaborators')
  );
  return all.filter((p) => matches(query, p.name)).sort(byDateDesc);
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug);
}

export function getProjectsByMember(slug: string): Project[] {
  return getProjects().filter((p) => p.contributors.includes(slug));
}

/** Everything ProjectPreviewCard needs, with relations resolved. */
export function toProjectCard(project: Project) {
  const collaborators = new Map(getCollaborators().map((c) => [c.slug, c]));
  return {
    name: project.name,
    shortDescription: project.shortDescription,
    date: project.date,
    href: `/projects/${project.slug}`,
    tags: project.tags.map((name) => ({ name })),
    contributors: resolveMembers(project.contributors),
    collaborators: project.collaborators.flatMap((slug) => {
      const c = collaborators.get(slug);
      return c
        ? [{ name: c.name, profileImageSrc: c.image ?? '', href: c.href ?? '' }]
        : [];
    }),
  };
}

/* ------------------------------------------------------------------ */
/* Publications                                                        */
/* ------------------------------------------------------------------ */

const publicationSchema = z.object({
  name: z.string(),
  publishedIn: optionalString,
  /** Lists are sorted by this date, newest first. */
  date: z.coerce.date(),
  /** Link to the full article. */
  href: optionalString,
  authors: z
    .array(
      z.object({
        firstName: z.string(),
        lastName: z.string(),
        /** Author profile link (ResearchGate, IEEE, ...). */
        href: optionalString,
      })
    )
    .nullish()
    .transform((v) => v ?? []),
  /** Lab members this publication is listed under (member slugs). */
  members: stringList,
});

/** The markdown body is the abstract. */
export type Publication = Entry<z.infer<typeof publicationSchema>>;

export function getPublications(query = ''): Publication[] {
  const all = loadCollection('publications', publicationSchema);
  checkRefs(
    'publications',
    all,
    'member',
    'members',
    (p: Publication) => p.members,
    slugsOf('members')
  );
  return all.filter((p) => matches(query, p.name, p.body)).sort(byDateDesc);
}

export function getPublicationsByMember(slug: string): Publication[] {
  return getPublications().filter((p) => p.members.includes(slug));
}

/* ------------------------------------------------------------------ */
/* Blogs                                                               */
/* ------------------------------------------------------------------ */

const blogSchema = z.object({
  name: z.string(),
  shortDescription: z.string(),
  date: z.coerce.date(),
  /** Cover image for the list card, path under /public. */
  cover: assetPath,
  /** Member slugs. */
  authors: stringList,
});

export type Blog = Entry<z.infer<typeof blogSchema>>;

export function getBlogs(query = ''): Blog[] {
  const all = loadCollection('blogs', blogSchema);
  checkRefs(
    'blogs',
    all,
    'author',
    'members',
    (b: Blog) => b.authors,
    slugsOf('members')
  );
  return all
    .filter((b) => matches(query, b.name, b.shortDescription))
    .sort(byDateDesc);
}

export function getBlog(slug: string): Blog | undefined {
  return getBlogs().find((b) => b.slug === slug);
}

/* ------------------------------------------------------------------ */
/* Home page                                                           */
/* ------------------------------------------------------------------ */

const homeSchema = z.object({
  /** Photos in the community carousel, in order. Paths under /public. */
  communityImages: stringList.transform((list) => list.map(withBasePath)),
});

export function getHome() {
  return parse(path.join(CONTENT_DIR, 'home.md'), homeSchema).data;
}
