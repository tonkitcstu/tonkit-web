/** @type {import('next').NextConfig} */
const nextConfig = {
  images:{
    remotePatterns:[
      {
        protocol: "https",
        hostname: "**",
      }
    ]
  },
  eslint: {
    dirs: ['./'],
  },
  typescript: {
    tsconfigPath: './tsconfig.json',
  },
  output: 'standalone',
}

module.exports = nextConfig
