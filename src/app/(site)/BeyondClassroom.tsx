import Image from 'next/image';
import Link from 'next/link';
import type { About, Career, Event } from '@/payload-types';
import { eventDay, eventSeasons } from './event-dates';

const number = (value: number) => value.toLocaleString('en-GB');

// Key figures and one box per club year. Each box opens that year's full list of events.
export default function BeyondClassroom({ events, history, awards, today }: { events: Event[]; history: About['membershipHistory']; awards: Career['awards']; today: string }) {
  const seasons = eventSeasons(events);
  const members = history?.at(-1)?.members;
  const held = events.filter((event) => { const day = eventDay(event); return day ? day < today : true; }).length;
  const kpis = [
    members ? { value: number(members), label: 'Members today' } : null,
    { value: number(held), label: 'Events held' },
    { value: String(Number(today.slice(0, 4)) - 2019), label: 'Years since 2019' },
    awards?.length ? { value: String(awards.length), label: 'Awards and recognitions' } : null,
  ].filter((kpi): kpi is { value: string; label: string } => !!kpi);

  return <section id="beyond" className="beyond" aria-labelledby="beyond-title">
    <div className="beyond-inner">
      <div className="beyond-heading"><h2 id="beyond-title">Beyond the<br /><em>classroom.</em></h2><p>Every club year in talks, visits, competitions and conversations. Open a year to see all of its events.</p></div>
      <div className="kpis"><h3>Key performance indicators</h3><dl>{kpis.map(({ value, label }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></div>
      {seasons.length ? <ul className="seasons" role="list">{seasons.map((season) => {
        const cover = season.events.map((event) => (typeof event.image === 'object' ? event.image : null)).find((image) => image?.url);
        return <li key={season.slug}><Link className="season-card" href={`/events/${season.slug}`}>
          <div className={`event-image${cover?.url ? '' : ' event-image-placeholder'}`}>{cover?.url ? <Image src={cover.url} alt="" fill sizes="(max-width: 700px) 44vw, 280px" /> : <span aria-hidden="true">CIC</span>}</div>
          <div className="season-copy"><h3>{season.label} Sessions</h3><p>{season.events.length} event{season.events.length === 1 ? '' : 's'}</p><span className="season-more">See all events <span aria-hidden="true">→</span></span></div>
        </Link></li>;
      })}</ul> : <div className="event-empty"><h3>Our archive is taking shape.</h3><p>Club years appear here as events are published.</p></div>}
    </div>
  </section>;
}
