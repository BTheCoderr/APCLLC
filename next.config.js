/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
    domains: ['apcllc.co'],
  },
  // Netlify specific settings
  trailingSlash: false,
  env: {
    NEXT_PUBLIC_BASE_URL: process.env.NEXT_PUBLIC_BASE_URL || 'https://apcllc.co',
    RESEND_API_KEY: process.env.RESEND_API_KEY || 'REMOVED_SECRET',
  },
  // Basic webpack config
  webpack: (config) => {
    return config;
  },
  // Disable type checking and linting during build
  typescript: {
    ignoreBuildErrors: true, 
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

module.exports = nextConfig;
