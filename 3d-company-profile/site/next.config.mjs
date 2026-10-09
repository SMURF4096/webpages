/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: '/3d-company-profile',
  allowedDevOrigins: ['192.168.1.110'],
  output: 'export',
  trailingSlash: true,
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: '/3d-company-profile',
  },
};

export default nextConfig;
