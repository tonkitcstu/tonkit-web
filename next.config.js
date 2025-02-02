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
    domains: [`${process.env.BACKEND_HOST}`],
    remotePatterns: [
      {
        protocol: `${process.env.BACKEND_SCHEME}`,
        hostname: `${process.env.BACKEND_HOST}`,
        port: `${process.env.BACKEND_PORT}`,
      },
    ],
  },
};

module.exports = nextConfig;
