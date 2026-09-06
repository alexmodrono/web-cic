import type { NextConfig } from 'next';
import { withPayload } from '@payloadcms/next/withPayload';

// The site is server-rendered now: Payload's admin and API need a Node runtime,
// so the former static export is gone. Deploy to Vercel or any Node host.
const nextConfig: NextConfig = {
  images: { unoptimized: true },
  // Film frames and site images rarely change and are heavy; let browsers keep them for a week.
  async headers() {
    return [{ source: '/:folder(campus-frames|entrance-frames|talk-frames|images)/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }] }];
  },
};

export default withPayload(nextConfig);
