/** @type {import('next').NextConfig} */
const nextConfig = {
  compress: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  async redirects() {
    const redirects = [];

    // Trailing slash removal — redirect /path/ to /path (except root)
    redirects.push({
      source: '/:path+/',
      destination: '/:path+',
      permanent: true,
    });

    // Retired pages: send visitors (and search engines) somewhere useful
    const retired = [
      { source: '/orthopedic', destination: '/services' },
      { source: '/patient-guides', destination: '/recovery' },
      { source: '/patient-guides/:path*', destination: '/recovery' },
      { source: '/ortho-doctor-near-me', destination: '/contact' },
      { source: '/ortho-and-nerve-doctor-near-me', destination: '/contact' },
      { source: '/best-ortho-doctor-in-chitwan', destination: '/about' },
      { source: '/best-ortho-doctor-in-nepal', destination: '/about' },
      { source: '/best-orthopedic-doctor-in-bharatpur-chitwan', destination: '/about' },
    ];
    retired.forEach((r) => redirects.push({ ...r, permanent: true }));

    // Redirect known moved pages
    // Add new entries here as URLs change over time
    // Format: { source: '/old-path', destination: '/new-path', permanent: true }

    return redirects;
  },
  async rewrites() {
    return [
      { source: '/:type(services|conditions|symptoms|recovery)/:slug.md', destination: '/md/:type/:slug' },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      {
        // Filenames are not content-hashed, so use a long-but-revalidated cache
        source: '/images/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=2592000' },
        ],
      },
      {
        source: '/favicon.svg',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
    ];
  },
};

export default nextConfig;
