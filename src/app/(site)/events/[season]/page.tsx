import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getContent } from '../../content';
import { eventSeasons, madridDate } from '../../event-dates';
import EventCard from '../../EventCard';
import SiteHeader from '../../SiteHeader';
import SiteFooter from '../../SiteFooter';

export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ season: string }> };

const label = (slug: string) => slug.replace('-', '/');

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { season } = await params;
  const title = `${label(season)} Sessions | Comillas Investment Club`;
  const description = `Every Comillas Investment Club event from the ${label(season)} club year.`;
  return { title, description, alternates: { canonical: `/events/${season}` }, openGraph: { title, description, url: `/events/${season}`, type: 'website', siteName: 'Comillas Investment Club' } };
}

export default async function SeasonPage({ params }: Props) {
  const { season: slug } = await params;
  const { events, settings, legal } = await getContent();
  const seasons = eventSeasons(events);
  const index = seasons.findIndex((season) => season.slug === slug);
  if (index === -1) notFound();
  const season = seasons[index];
  const newer = seasons[index - 1];
  const older = seasons[index + 1];
  const today = madridDate(new Date());

  return <>
    <SiteHeader joinLabel={settings.joinLabel} />
    <main id="main-content" className="directory-page season-page" tabIndex={-1}>
      <div className="page-intro">
        <Link className="back-link" href="/events#beyond">← Beyond the classroom</Link>
        <div className="page-intro-grid"><h1>{season.label}<br />Sessions.</h1><div><p className="page-lead">{season.events.length} event{season.events.length === 1 ? '' : 's'} this club year.</p><p>Club years run from September to August. Events without a confirmed date are listed under the year they were announced.</p></div></div>
      </div>
      <div className="event-list">{season.events.map((event) => <EventCard key={event.id} event={event} today={today} list />)}</div>
      <nav className="season-nav" aria-label="Other club years">
        {older ? <Link className="text-link" href={`/events/${older.slug}`}><span aria-hidden="true">←</span> {older.label} Sessions</Link> : <span />}
        {newer ? <Link className="text-link" href={`/events/${newer.slug}`}>{newer.label} Sessions <span aria-hidden="true">→</span></Link> : <span />}
      </nav>
    </main>
    <SiteFooter settings={settings} legal={legal} />
  </>;
}
