/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [],
  },
  serverExternalPackages: ['@supabase/ssr'],
};

module.exports = nextConfig;
