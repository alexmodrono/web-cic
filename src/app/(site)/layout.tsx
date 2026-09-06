import type { Metadata } from 'next';
import config from '@payload-config';
import { getPayload } from 'payload';
import { siteUrl } from '@/site-url';
import '../globals.css';

export async function generateMetadata(): Promise<Metadata> {
  const payload = await getPayload({ config });
  const settings = await payload.findGlobal({ slug: 'settings' });
  const title = settings.metaTitle;
  const description = settings.metaDescription;
  const image = { url: '/images/campus-poster.jpg', width: 1280, height: 720, alt: 'Universidad Pontificia Comillas, Madrid' };
  return {
    metadataBase: new URL(siteUrl()),
    title,
    description,
    alternates: { canonical: '/' },
    openGraph: { type: 'website', url: '/', siteName: 'Comillas Investment Club', title, description, locale: 'en_GB', images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
    robots: process.env.SITE_NOINDEX === '1' ? { index: false, follow: false } : { index: true, follow: true },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
