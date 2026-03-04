/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Optimize for CSR
  experimental: {
    optimizePackageImports: ['@reduxjs/toolkit', 'react-redux', 'axios'],
  },

  // Allow external images from API
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'pedagogyfutures.org',
      },
      // TODO: Remove before production — only needed for API seed/test data placeholder images
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
      },
    ],
  },

  // SCSS support
  sassOptions: {
    includePaths: ['./src/styles'],
  },

  // Environment variables exposed to the browser
  env: {
    NEXT_PUBLIC_API_BASE_URL:
      process.env.NEXT_PUBLIC_API_BASE_URL ||
      'https://overabstemious-unnumerated-ute.ngrok-free.dev',
  },

  // Security headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
        ],
      },
    ];
  },

  // Output configuration
  output: 'standalone',
};

module.exports = nextConfig;
