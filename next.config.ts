import type { NextConfig } from 'next';
import { withPayload } from '@payloadcms/next/withPayload';

// The site is server-rendered: Payload's admin and API need a Node runtime.
const nextConfig: NextConfig = {
  // Uploads and site images are resized per screen and served as WebP. Only these paths are optimised;
  // resized copies are kept for a month (uploads get a new filename whenever they change).
  images: {
    localPatterns: [{ pathname: '/api/media/file/**', search: '' }, { pathname: '/images/**', search: '' }, { pathname: '/talk-frames/hd/**', search: '' }],
    minimumCacheTTL: 2678400,
  },
  // Film frames and site images rarely change and are heavy; let browsers keep them for a week.
  async headers() {
    return [{ source: '/:folder(campus-frames|entrance-frames|talk-frames|images)/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }] }];
  },
};

export default withPayload(nextConfig);
