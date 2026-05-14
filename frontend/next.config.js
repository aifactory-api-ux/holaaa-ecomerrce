/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: {
    VITE_API_URL: process.env.VITE_API_URL || 'http://localhost:23001',
  },
};

module.exports = nextConfig;