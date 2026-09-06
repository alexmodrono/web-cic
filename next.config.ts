import type { NextConfig } from 'next';
import { withPayload } from '@payloadcms/next/withPayload';

// The site is server-rendered now: Payload's admin and API need a Node runtime,
// so the former static export is gone. Deploy to Vercel or any Node host.
const nextConfig: NextConfig = { images: { unoptimized: true } };

export default withPayload(nextConfig);
