/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // output: 'export',
  env: {
    DEV_ENV: process.env.DEV_ENV,
  },
  async rewrites() {
    return [{ source: '/sitemap.xml', destination: '/api/sitemap.xml' }];
  },
};

export default nextConfig;
