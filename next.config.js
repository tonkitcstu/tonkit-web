/** @type {import('next').NextConfig} */

// Old Strapi numeric IDs -> content slugs, so links to the previous site keep working.
const legacyIds = require('./content/legacy-ids.json');

const nextConfig = {
  eslint: {
    dirs: ['./'],
  },
  typescript: {
    tsconfigPath: './tsconfig.json',
  },
  output: 'standalone',
  async redirects() {
    const legacy = Object.entries(legacyIds).flatMap(([collection, ids]) =>
      Object.entries(ids).map(([id, slug]) => ({
        // Member pages used to live under /members/:id/projects|publications.
        source:
          collection === 'members'
            ? `/members/${id}/:tab(projects|publications)?`
            : `/${collection}/${id}`,
        destination: `/${collection}/${slug}`,
        permanent: true,
      }))
    );
    return [
      ...legacy,
      // Member pages used to be split into tabs; they are now one page.
      {
        source: '/members/:slug/:tab(projects|publications)',
        destination: '/members/:slug',
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
