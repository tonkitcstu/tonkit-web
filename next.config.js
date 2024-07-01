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
    remotePatterns: [
      {
        protocol: 'http',
        hostname: '13.250.127.19',
        port: '1337',
      },
    ],
  },
}

module.exports = nextConfig
