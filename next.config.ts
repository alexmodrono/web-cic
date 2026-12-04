import type { NextConfig } from 'next';
import { withPayload } from '@payloadcms/next/withPayload';

// The site is server-rendered: Payload's admin and API need a Node runtime.
const nextConfig: NextConfig = {
  // Uploads and site images are resized per screen and served as WebP. Only these paths are optimised;
  // resized copies are kept for a month (uploads get a new filename whenever they change).
  images: {
    localPatterns: [{ pathname: '/api/media/file/**', search: '' }, { pathname: '/images/**', search: '' }, { pathname: '/film/**', search: '' }],
    minimumCacheTTL: 2678400,
  },
  // Film frame folders are named by a hash of their content, so browsers and Cloudflare's edge keep
  // them for a year. Site images keep their names when they change; they are kept for a week.
  async headers() {
    return [
      { source: '/film/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
      { source: '/images/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }] },
    ];
  },
};

export default withPayload(nextConfig);
