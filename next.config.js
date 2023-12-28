/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    dirs: ['./'],
  },
  typescript: {
    tsconfigPath: './tsconfig.json',
  },
  output: 'standalone',
}

module.exports = nextConfig
