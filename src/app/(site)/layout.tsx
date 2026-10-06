import type { Metadata } from 'next';
import { siteUrl } from '@/site-url';
import { getContent } from './content';
import '../globals.css';

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getContent();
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
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
