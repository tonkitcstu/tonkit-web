"""One-off: convert the production Strapi snapshot into markdown content files.

Inputs (gitignored, in .strapi-snapshot/):
  fetch-cache/   Next.js fetch cache from the last build against production Strapi
  blog.json      the published blog post, exported from the local CMS database
  cms-uploads/   the local CMS uploads folder (community images)
plus uploads/ (the production Strapi media dump).

Usage: python3 -I scripts/migrate-strapi.py
Overwrites content/ and public/images/{members,projects,blogs,collaborators,community}.
Safe to delete once the migration is accepted.
"""
import base64, json, os, re, shutil, urllib.parse
import yaml

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SNAP = os.path.join(REPO, '.strapi-snapshot')
UPLOADS = os.path.join(REPO, 'uploads')
CMS_UPLOADS = os.path.join(SNAP, 'cms-uploads')
CONTENT = os.path.join(REPO, 'content')
PUBLIC = os.path.join(REPO, 'public')
report = []

E = []
for f in sorted(os.listdir(os.path.join(SNAP, 'fetch-cache'))):
    d = json.load(open(os.path.join(SNAP, 'fetch-cache', f)))
    if d.get('kind') != 'FETCH':
        continue
    body = d['data']['body']
    try:
        body = base64.b64decode(body).decode()
    except Exception:
        pass
    try:
        E.append({'url': urllib.parse.unquote(d['data']['url']), 'json': json.loads(body)})
    except Exception:
        pass


def entries(pred):
    return [e['json'] for e in E if pred(e['url'])]


# ---------------------------------------------------------------- output
for sub in ['members', 'projects', 'blogs', 'collaborators', 'community']:
    shutil.rmtree(os.path.join(PUBLIC, 'images', sub), ignore_errors=True)
for sub in ['members', 'projects', 'publications', 'blogs', 'collaborators']:
    shutil.rmtree(os.path.join(CONTENT, sub), ignore_errors=True)


class Dumper(yaml.SafeDumper):
    pass


def _str(dumper, s):
    style = '|' if '\n' in s else None
    return dumper.represent_scalar('tag:yaml.org,2002:str', s, style=style)


Dumper.add_representer(str, _str)


def write_md(path, front, body=''):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    fm = yaml.dump(front, Dumper=Dumper, sort_keys=False, allow_unicode=True, width=88)
    with open(path, 'w') as f:
        f.write('---\n' + fm + '---\n')
        if body.strip():
            f.write('\n' + body.strip() + '\n')


def slugify(s):
    return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')


def copy_upload(url, dest_dir, name=None, prefer=('large_',), src_dir=UPLOADS):
    """Copy a Strapi upload into public/images, returning its public path."""
    base = url.split('/uploads/')[-1]
    src = next((os.path.join(src_dir, p + base) for p in list(prefer) + ['']
                if os.path.exists(os.path.join(src_dir, p + base))), None)
    if src is None:
        report.append(f'MISSING upload {base}')
        return None
    ext = os.path.splitext(base)[1].lower()
    if ext == '.jpeg':
        ext = '.jpg'
    if name is None:
        name = slugify(re.sub(r'_[0-9a-f]{10}$', '', os.path.splitext(base)[0]))
    out = os.path.join(PUBLIC, 'images', dest_dir, name + ext)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    shutil.copyfile(src, out)
    return '/images/' + dest_dir + '/' + name + ext


# ---------------------------------------------------------------- blocks -> markdown
def esc(t):
    return re.sub(r'([\\`*_\[\]<>~])', r'\\\1', t)


def inline(children):
    out = ''
    for n in children or []:
        if n.get('type') == 'link':
            text = inline(n.get('children'))
            url = n.get('url', '')
            out += f'[{text}]({url})' if re.match(r'^(https?://|mailto:|/)', url) else text
            continue
        t = n.get('text', '')
        core = t.strip()
        if not core:
            out += t
            continue
        lead = t[: len(t) - len(t.lstrip())]
        trail = t[len(t.rstrip()):]
        core = esc(core)
        if n.get('code'):
            core = '`' + core.replace('\\', '') + '`'
        if n.get('strikethrough'):
            core = '~~' + core + '~~'
        if n.get('italic'):
            core = '_' + core + '_'
        if n.get('bold'):
            core = '**' + core + '**'
        out += lead + core + trail
    # Strapi renders "\n" inside text as <br>; in markdown that is "\" + newline.
    out = re.sub(r'[ \t]*\n[ \t]*', '\\\n', out.strip())
    return re.sub(r'^(\\\n)+|(\\\n)+$', '', out)


def escape_line_start(s):
    return re.sub(r'^(\s*)([#>+-]|\d+\.)(\s)', r'\1\\\2\3', s, flags=re.M)


def list_md(b, depth):
    lines = []
    ordered = b.get('format') == 'ordered'
    for i, item in enumerate(b.get('children', [])):
        if item.get('type') == 'list':
            lines.append(list_md(item, depth + 1))
            continue
        marker = f'{i + 1}.' if ordered else '-'
        text = inline(item.get('children')).replace('\\\n', '\\\n' + '  ' * (depth + 1))
        lines.append('  ' * depth + marker + ' ' + text)
    return '\n'.join(lines)


def blocks_to_md(blocks, img_dir):
    parts = []
    for b in blocks or []:
        t = b.get('type')
        if t == 'paragraph':
            s = inline(b.get('children'))
            if s.strip():
                parts.append(escape_line_start(s))
        elif t == 'heading':
            parts.append('#' * b.get('level', 2) + ' ' + inline(b.get('children')))
        elif t == 'list':
            parts.append(list_md(b, 0))
        elif t == 'quote':
            parts.append('> ' + inline(b.get('children')).replace('\n', '\n> '))
        elif t == 'code':
            parts.append('```\n' + ''.join(c.get('text', '') for c in b.get('children', [])) + '\n```')
        elif t == 'image':
            img = b['image']
            path = copy_upload(img['url'], img_dir)
            alt = os.path.splitext(img.get('alternativeText') or '')[0]
            if path:
                parts.append(f'![{alt}]({path})')
        else:
            report.append(f'UNHANDLED block {t}')
    return '\n\n'.join(parts)


# ---------------------------------------------------------------- members
member_list = entries(lambda u: '/api/members?fields' in u)[0]['data']
details = {}
for j in entries(lambda u: '/api/members?filters[id]=' in u):
    for m in j['data']:
        details.setdefault(m['id'], {}).update({k: v for k, v in m.items() if v is not None})

member_slugs = {
    m['id']: slugify(m['firstName'] + ' ' + m['lastName'].split(',')[0]) for m in member_list
}
LONG = 80
order_in_group = {}
for m in member_list:  # already sorted by role.rank, as production rendered it
    d = details.get(m['id'], {})
    slug = member_slugs[m['id']]
    role = m.get('role') or {}
    lines = [l.strip() for l in (d.get('researchInterest') or '').split('\n') if l.strip()]
    split = []
    for l in lines:
        parts = [x.strip() for x in l.split(',') if x.strip()]
        split += parts if len(l) > LONG and all(len(x) <= 40 for x in parts) else [l]
    chips = [l for l in split if len(l) <= LONG]
    long_lines = [l for l in split if len(l) > LONG]
    front = {'firstName': m['firstName'].strip(), 'lastName': m['lastName'].strip()}
    if role:
        order_in_group[role['group']] = order_in_group.get(role['group'], 0) + 1
        front.update(role=role['name'], group=role['group'], order=order_in_group[role['group']])
    else:
        report.append(f'member {slug}: no role in Strapi -> not listed on /members (page exists)')
    img = (m.get('profileImage') or {}).get('url')
    front['image'] = copy_upload(img, 'members', slug, prefer=('medium_',)) if img else None
    front['email'] = m.get('email') or None
    front['github'] = m.get('gitHub') or None
    front['researchInterests'] = chips
    if long_lines:
        report.append(f'member {slug}: long research-interest text moved to About body')
    write_md(os.path.join(CONTENT, 'members', slug + '.md'), front,
             '\n\n'.join(escape_line_start(esc(l)) for l in long_lines))

pub_members = {}
for mid, d in details.items():
    for p in d.get('publications') or []:
        if mid in member_slugs:
            pub_members.setdefault(p['id'], []).append(member_slugs[mid])

# ---------------------------------------------------------------- collaborators
SHORT = {
    'national-institute-of-advanced-industrial-science-and-technology': 'aist',
    'hlrs-high-performance-computing-center-stuttgart': 'hlrs',
    'nara-institute-of-science-and-technology': 'naist',
    'institute-for-systems-and-computer-engineering-technology-and-science': 'inesc-tec',
    'national-applied-research-laboratories': 'narlabs',
    'national-science-and-technology-development-agency': 'nstda',
    'university-of-california-san-diego': 'ucsd',
    'universiti-sains-malaysia': 'usm',
}
COLLAB_SLUGS = {}
for i, c in enumerate(entries(lambda u: '/api/collaborators?' in u)[0]['data']):
    name = c['name'].strip()
    slug = SHORT.get(slugify(name), slugify(name))
    COLLAB_SLUGS[c['id']] = slug
    img = (c.get('profileImage') or {}).get('url')
    write_md(os.path.join(CONTENT, 'collaborators', slug + '.md'), {
        'name': name,
        'href': c.get('href') or None,
        'image': copy_upload(img, 'collaborators', slug, prefer=()) if img else None,
        'order': i + 1,  # production sorted by updatedAt desc
    })

# ---------------------------------------------------------------- projects
PROJECT_SLUGS = {
    84: 'aircraft-noise-calculator',
    71: 'digital-twin-visualization-sage2',
    78: 'digital-twins-prototype-cstu-building',
    20: 'jupyterhub-collaborative-learning-environment',
    22: 'federated-learning-eeg-eye-state',
    80: 'web-based-issue-reporting-system',
    24: 'thai-fake-news-naive-bayes',
    87: 'noise-map',
    74: 'decision-making-digital-twins-display-environments',
    82: 'noise-field-recorder-data-management',
    83: 'sentiment-analysis',
}
full = {p['id']: p for p in entries(lambda u: u.endswith('/api/projects'))[0]['data']}
rel = {p['id']: p for j in entries(lambda u: '/api/projects?sort' in u) for p in j['data']}
for pid, p in full.items():
    slug = PROJECT_SLUGS[pid]
    r = rel.get(pid, {})
    write_md(os.path.join(CONTENT, 'projects', slug + '.md'), {
        'name': re.sub(r'\s+', ' ', p['name']).strip(),
        'shortDescription': (p.get('shortDescription') or '').strip(),
        'date': p['updatedAt'],
        'tags': [t['name'] for t in r.get('tags') or []],
        'contributors': [member_slugs[c['id']] for c in r.get('contributors') or [] if c['id'] in member_slugs],
        'collaborators': [COLLAB_SLUGS[c['id']] for c in r.get('collaborators') or [] if c['id'] in COLLAB_SLUGS],
    }, blocks_to_md(p.get('content'), 'projects/' + slug))

# ---------------------------------------------------------------- publications
PUB_SLUGS = {
    36: 'single-flyover-aircraft-noise-algorithm',
    35: 'bangkok-airport-short-term-noise',
    34: 'picture-frustration-study-environmental-protection',
    32: 'thai-preschooler-speech-recognition',
    28: 'digital-twin-smart-building-edge-cloud',
    27: 'resource-saving-secure-iot-protocols',
    15: 'crowdsourcing-text-mining-covid19-supply-requests',
}
# Production sorted by updatedAt desc. Real timestamps come from the CMS DB; the three
# newest are not in that DB, so they get placeholder dates that keep production order.
PUB_DATES = {
    36: '2025-02-19', 35: '2025-02-18', 34: '2025-02-17',
    32: '2025-02-16T13:20:59Z', 28: '2025-02-16T13:16:05Z',
    27: '2025-02-16T13:15:38Z', 15: '2025-02-16T13:04:11Z',
}
for p in entries(lambda u: '/api/publications?' in u)[0]['data']:
    slug = PUB_SLUGS[p['id']]
    authors = []
    for a in p.get('authors') or []:
        a2 = {'firstName': a['firstName'].strip(), 'lastName': a['lastName'].strip()}
        if a.get('href'):
            a2['href'] = a['href']
        authors.append(a2)
    write_md(os.path.join(CONTENT, 'publications', slug + '.md'), {
        'name': p['name'].strip(),
        'publishedIn': (p.get('publishedIn') or '').strip() or None,
        'date': PUB_DATES[p['id']],
        'href': p.get('href') or None,
        'authors': authors,
        'members': pub_members.get(p['id'], []),
    }, escape_line_start(esc((p.get('abstract') or '').strip())))

# ---------------------------------------------------------------- blog (local CMS DB)
blog = json.load(open(os.path.join(SNAP, 'blog.json')))
body = blocks_to_md(blog['content'], 'blogs/lab-meeting')
first_img = re.search(r'!\[[^\]]*\]\(([^)]+)\)', body)
write_md(os.path.join(CONTENT, 'blogs', 'lab-meeting.md'), {
    'name': blog['name'].strip(),
    'shortDescription': blog['shortDescription'].strip(),
    'date': blog['updatedAt'][:10],
    'cover': first_img.group(1) if first_img else None,
    'authors': [member_slugs[a] for a in blog['authors'] or [] if a in member_slugs],
}, body)

# ---------------------------------------------------------------- home: community images
community = []
for c in entries(lambda u: '/api/communityimages' in u)[0]['data']:
    base = c['image']['url'].split('/uploads/')[-1]
    stem = re.sub(r'_[0-9a-f]{10}$', '', os.path.splitext(base)[0])
    local = sorted(f for f in os.listdir(CMS_UPLOADS)
                   if re.match(re.escape(stem) + r'_[0-9a-f]{10}\.', f))
    if not local:
        report.append(f'MISSING community image {base}')
        continue
    community.append(copy_upload('/uploads/' + local[0], 'community', slugify(stem),
                                 src_dir=CMS_UPLOADS))
write_md(os.path.join(CONTENT, 'home.md'), {'communityImages': community})

# ---------------------------------------------------------------- legacy URL map
legacy = {
    'members': {str(i): s for i, s in member_slugs.items()},
    'projects': {str(i): s for i, s in PROJECT_SLUGS.items()},
    'blogs': {'13': 'lab-meeting'},
}
json.dump(legacy, open(os.path.join(CONTENT, 'legacy-ids.json'), 'w'), indent=2)
print('\n'.join(report) or 'ok')
