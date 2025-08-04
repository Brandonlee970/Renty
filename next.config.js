/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'source.unsplash.com',
        port: '',
        // allow anything under /1600x900/, including query strings
        pathname: '/1600x900/**',
      },
    ],
  },
};

module.exports = nextConfig;
