/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    dirs: ['./'],
  },
  typescript: {
    tsconfigPath: './tsconfig.json',
  },
  output: 'standalone',
  images: {
    domains: process.env.BACKEND_HOST ? [process.env.BACKEND_HOST] : [],
    remotePatterns: process.env.BACKEND_HOST
      ? [
          {
            protocol: process.env.BACKEND_SCHEME,
            hostname: process.env.BACKEND_HOST,
            ...(process.env.BACKEND_PORT && { port: process.env.BACKEND_PORT }),
          },
        ]
      : [],
  },
};

module.exports = nextConfig;
