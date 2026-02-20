/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@nexus/shared'],
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'api.dicebear.com' },
    ],
  },
};

export default nextConfig;
