/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    dirs: ['./'],
  },
  typescript: {
    tsconfigPath: './tsconfig.json',
  },
}

module.exports = nextConfig
