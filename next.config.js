/** @type {import('next').NextConfig} */

// The site is a static export served by GitHub Pages. On a project page
// (tonkitcstu.github.io/tonkit-web) everything lives under /tonkit-web;
// on a custom domain, build with NEXT_PUBLIC_BASE_PATH unset.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig = {
  eslint: {
    dirs: ['./'],
  },
  typescript: {
    tsconfigPath: './tsconfig.json',
  },
  output: 'export',
  basePath,
  // Emit /projects/index.html etc., which static hosts serve at /projects/.
  trailingSlash: true,
  images: {
    // No image optimization server on static hosting.
    unoptimized: true,
  },
};

module.exports = nextConfig;
