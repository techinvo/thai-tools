/** @type {import('next').NextConfig} */
const nextConfig = {
  // Served under dev-tools-hub.website/th via rewrite from the main site
  basePath: '/th',

  // Strict mode for better development experience
  reactStrictMode: true,

  // Compression
  compress: true,

  // Power header removal for security
  poweredByHeader: false,

  // Headers for SEO and security
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
        ],
      },
    ]
  },
}

export default nextConfig
