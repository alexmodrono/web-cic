import Link from 'next/link';
import type { Event, EventsSection } from '@/payload-types';
import EventCard from './EventCard';
import { lines } from './lines';
import { upcomingEvents } from './event-dates';

export default function UpcomingEvents({ section, events, today }: { section: EventsSection; events: Event[]; today: string }) {
  const upcoming = upcomingEvents(events, today).slice(0, 3);
  return <section id="events" className="events section" aria-labelledby="events-title">
    <div className="section-heading"><h2 id="events-title">{lines(section.heading)}<br /><em>{section.accent}</em></h2><Link className="text-link" href="/events">{section.linkLabel} <span aria-hidden="true">↗</span></Link></div>
    {upcoming.length ? <div className="event-grid">{upcoming.map((event) => <EventCard key={event.id} event={event} today={today} />)}</div> : <div className="event-empty"><h3>{section.emptyTitle}</h3><p>{section.emptyText}</p></div>}
  </section>;
}
