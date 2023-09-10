/** @type {import('next').NextConfig} */
const nextConfig = {
	images: {
		domains: ['picsum.photos', 'dummyimage.com'],
	},
	eslint: {
		dirs: ['./'],
	},
	typescript: {
		tsconfigPath: './tsconfig.json',
	},
}

module.exports = nextConfig
