import type { Metadata } from 'next';
import Link from 'next/link';
import { getContent } from '../content';
import { madridDate } from '../event-dates';
import EventsBrowser from '../EventsBrowser';
import BeyondClassroom from '../BeyondClassroom';
import SiteHeader from '../SiteHeader';
import SiteFooter from '../SiteFooter';

export const dynamic = 'force-dynamic';

const title = 'Events | Comillas Investment Club';
const description = 'Discover upcoming talks, company visits and gatherings at Comillas Investment Club, and explore the full event archive.';
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: '/events' },
  openGraph: { title, description, url: '/events', type: 'website', siteName: 'Comillas Investment Club', images: ['/images/campus-poster.jpg'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/images/campus-poster.jpg'] },
};

export default async function EventsPage() {
  const { events, settings, beyond, about, careers, legal } = await getContent();
  const today = madridDate(new Date());
  return <>
    <SiteHeader joinLabel={settings.joinLabel} />
    <main id="main-content" tabIndex={-1}>
      <div className="directory-page">
      <div className="page-intro">
        <Link className="back-link" href="/">← Back to the club</Link>
        <div className="page-intro-grid"><h1>Events.</h1><div><p className="page-lead">{beyond.heading} {beyond.accent}</p><p>Talks, company visits and conversations that bring our community together. Find your next event or revisit the moments that shaped the club.</p></div></div>
      </div>
      <EventsBrowser events={events} today={today} />
      </div>
      <BeyondClassroom events={events} history={about.membershipHistory} awards={careers.awards} today={today} />
    </main>
    <SiteFooter settings={settings} legal={legal} />
  </>;
}
