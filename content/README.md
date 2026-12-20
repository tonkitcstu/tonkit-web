# Site content

All website content lives here as Markdown files. Edit a file, commit, and the
site rebuilds with the change. No CMS needed.

Each file has two parts:

```md
---
name: Some value        # frontmatter: structured fields, in YAML
tags:
  - A list
---

Everything after the second `---` is the **body**, written in Markdown.
```

- **The file name is the URL.** `content/projects/noise-map.md` is served at `/projects/noise-map`.
  Use lowercase words joined by `-`. Renaming a file changes its URL.
- **Relations use file names.** A project lists its contributors as member file
  names without `.md` (e.g. `thapana-boonchoo`).
- **Images** go in `public/images/<collection>/`, and are referenced by path starting
  at `/images/...`. In a body: `![Alt text](/images/projects/noise-map/figure-1.png)`.
- **Dates** are `YYYY-MM-DD`. Lists are sorted by date, newest first.
- Quote values containing `: ` or starting with a special character: `name: "Title: subtitle"`.
- Files starting with `_` are ignored (handy for drafts).
- A mistake in the frontmatter (missing field, wrong type, unknown group) fails the
  build with the file name and field, so a broken page never ships.

Markdown supports headings, **bold**, _italic_, links, lists, images, quotes, code,
and GitHub-style tables. End a line with `\` for a line break inside a paragraph.

---

## `members/` — `/members` and `/members/<file>`

```yaml
firstName: Jane
lastName: Doe, Ph.D.
role: Assistant Professor        # text shown under the name
group: professor                 # professor | graduate_student | undergraduate_student | alumni
                                 # leave empty to keep the profile page but hide it from /members
order: 1                         # position within its group, lowest first
image: /images/members/jane-doe.jpg
email: jane@example.com          # optional
github: https://github.com/jane  # optional
researchInterests:               # shown as chips
  - Machine Learning
  - Digital Twins
```

Body: optional bio, shown in an **About** card on the profile. Leave it empty to hide the card.
A member's projects and publications are collected automatically from those collections.

## `projects/` — `/projects` and `/projects/<file>`

```yaml
name: Noise Map
shortDescription: One or two sentences for the project card.
date: 2025-02-24                 # last updated
tags:
  - Internet of Things
contributors:                    # member file names
  - prapaporn-rattanatamrong
collaborators:                   # collaborator file names
  - aist
```

Body: the project page.

## `publications/` — `/publications`

```yaml
name: Paper title
publishedIn: 2022 IEEE 8th World Forum on Internet of Things (WF-IoT)
date: 2025-02-16                 # date added; controls order
href: https://doi.org/...        # "Read Full Article" link
authors:                         # in author order
  - firstName: Jane
    lastName: Doe
    href: https://www.researchgate.net/profile/...   # optional author link
members:                         # member file names; lists the paper on their profiles
  - jane-doe
```

Body: the abstract (searchable via `/publications?query=...`).

## `blogs/` — `/blogs` and `/blogs/<file>`

```yaml
name: Lab Meeting
shortDescription: Summary for the blog card.
date: 2025-02-19
cover: /images/blogs/lab-meeting/cover.jpg   # card image
authors:                                     # member file names
  - jarunchai-srisawat
```

Body: the post.

## `collaborators/` — home page grid, project cards

```yaml
name: Osaka University
href: https://www.osaka-u.ac.jp/en
image: /images/collaborators/osaka-university.png   # logo
order: 1                                            # position on the home page
```

No body.

## `home.md` — home page

```yaml
communityImages:                 # photos in the community carousel, in order
  - /images/community/img-4957.jpg
```

## `legacy-ids.json`

Maps the old Strapi numeric URLs (e.g. `/projects/84`) to the new file names, so
old links redirect. You don't need to edit it for new content.
