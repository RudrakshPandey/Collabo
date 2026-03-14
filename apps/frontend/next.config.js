/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@collabo/shared'],
  images: {
    domains: ['lh3.googleusercontent.com', 'avatars.githubusercontent.com'],
  },
};

module.exports = nextConfig;
