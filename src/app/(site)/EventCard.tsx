import Image from 'next/image';
import type { Event } from '@/payload-types';
import { eventDay, formatDay } from './event-dates';

export default function EventCard({ event, today, list = false }: { event: Event; today: string; list?: boolean }) {
  const image = typeof event.image === 'object' ? event.image : null;
  const day = eventDay(event);
  const status = day ? (day === today ? 'Today' : day > today ? 'Upcoming' : 'Past event') : null;

  return <article className={list ? 'event-row' : 'event-card'}>
    <div className={`event-image${image?.url ? '' : ' event-image-placeholder'}`}>
      {image?.url ? <Image src={image.url} alt={image.alt || event.title} fill sizes={list ? '(max-width: 700px) 88vw, 180px' : '(max-width: 700px) 88vw, 28vw'} /> : <span aria-hidden="true">CIC</span>}
    </div>
    <div className="event-copy">
      <div className="event-meta">{day ? <time dateTime={day}>{formatDay(day)}</time> : <span>{event.year ?? 'Date not listed'}</span>}{status && <span className={`event-status${day! >= today ? ' upcoming' : ''}`}>{status}</span>}</div>
      {event.tag && <p className="eyebrow">{event.tag}</p>}
      <h3>{event.title}</h3>
      <p className="event-description">{event.text}</p>
      {event.linkedin && <a className="text-link event-link" href={event.linkedin} target="_blank" rel="noreferrer" aria-label={`View ${event.title} on LinkedIn`}>View on LinkedIn <span aria-hidden="true">↗</span></a>}
    </div>
  </article>;
}
