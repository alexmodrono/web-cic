'use client';

import { useState } from 'react';
import type { Event } from '@/payload-types';
import EventCard from './EventCard';
import { allEvents, calendarMonth, eventDay, formatDay, recentEvents, shiftMonth, upcomingEvents } from './event-dates';

const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const monthFormatter = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });

export default function EventsBrowser({ events, today }: { events: Event[]; today: string }) {
  const [month, setMonth] = useState(today.slice(0, 7));
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const upcoming = upcomingEvents(events, today);
  // The last month stays in the list; older events live in their club year under Beyond the classroom.
  const recent = recentEvents(events, today);
  const latest = recent.length ? recent : allEvents(events).filter((event) => { const day = eventDay(event); return day !== null && day < today; }).slice(0, 3);
  const onDay = selectedDay ? allEvents(events).filter((event) => eventDay(event) === selectedDay) : [];
  const dates = new Map<string, number>();
  for (const event of events) {
    const day = eventDay(event);
    if (day) dates.set(day, (dates.get(day) ?? 0) + 1);
  }
  const monthLabel = monthFormatter.format(new Date(`${month}-01T12:00:00Z`));

  return <div className="events-layout">
    <aside className="events-sidebar" aria-label="Event calendar">
      <div className="calendar">
        <div className="calendar-top"><h2>Calendar</h2><button type="button" className="calendar-today" onClick={() => { setMonth(today.slice(0, 7)); setSelectedDay(null); }}>Today</button></div>
        <div className="calendar-month">
          <button type="button" aria-label="Previous month" onClick={() => setMonth(shiftMonth(month, -1))}>←</button>
          <p aria-live="polite">{monthLabel}</p>
          <button type="button" aria-label="Next month" onClick={() => setMonth(shiftMonth(month, 1))}>→</button>
        </div>
        <div className="calendar-grid" role="group" aria-label={monthLabel}>
          {weekdays.map((day) => <span className="calendar-weekday" key={day} aria-hidden="true">{day.slice(0, 1)}</span>)}
          {calendarMonth(month).map((day, index) => day ? <button
            key={day}
            type="button"
            className={dates.has(day) ? 'has-events' : undefined}
            aria-label={`${formatDay(day)}${dates.has(day) ? `, ${dates.get(day)} event${dates.get(day) === 1 ? '' : 's'}` : ', no events'}`}
            aria-pressed={selectedDay === day}
            aria-current={day === today ? 'date' : undefined}
            aria-controls="selected-day"
            onClick={() => setSelectedDay(selectedDay === day ? null : day)}
          >{Number(day.slice(-2))}</button> : <span key={`empty-${index}`} />)}
        </div>
        <p className="calendar-key"><span aria-hidden="true" /> Event scheduled</p>
        <p className="calendar-help">Choose a date to see its events.</p>
        {selectedDay && <button type="button" className="calendar-clear" onClick={() => setSelectedDay(null)}>Clear date filter <span aria-hidden="true">×</span></button>}
      </div>
      <div className="calendar-note"><p>Stay in the loop.</p><span>New talks, visits and club gatherings are added here as dates are confirmed.</span></div>
    </aside>
    <div className="events-lists">
      <section aria-labelledby="upcoming-title">
        <div className="event-list-heading"><h2 id="upcoming-title">Upcoming events</h2><span>{upcoming.length} scheduled</span></div>
        <p className="event-list-intro">Your next opportunities to meet, learn and connect.</p>
        {upcoming.length ? <div className="event-list">{upcoming.map((event) => <EventCard key={event.id} event={event} today={today} list />)}</div> : <div className="event-empty"><h3>More conversations to come.</h3><p>Our next events will appear here once dates are confirmed. Take a look at what the club has been up to below.</p></div>}
      </section>
      {selectedDay && <section id="selected-day" className="recent-events" aria-labelledby="selected-day-title">
        <div className="event-list-heading"><h2 id="selected-day-title">{formatDay(selectedDay)}</h2><span>{onDay.length} event{onDay.length === 1 ? '' : 's'}</span></div>
        <div role="status" className="event-filter-status"><p>Showing one date <button type="button" onClick={() => setSelectedDay(null)}>Clear date</button></p></div>
        {onDay.length ? <div className="event-list">{onDay.map((event) => <EventCard key={event.id} event={event} today={today} list />)}</div> : <div className="event-empty"><h3>No events on this date.</h3><p>Choose another day, or browse every club year under Beyond the classroom.</p></div>}
      </section>}
      <section className="recent-events" aria-labelledby="past-title">
        <div className="event-list-heading"><h2 id="past-title">Past events</h2><span>{recent.length ? 'Last month' : 'Most recent'}</span></div>
        <p className="event-list-intro">{recent.length ? 'What the club has been up to over the last month.' : 'Nothing in the last month yet. These are our most recent events.'} Earlier events are under <a className="inline-link" href="#beyond">Beyond the classroom</a>.</p>
        {latest.length ? <div className="event-list">{latest.map((event) => <EventCard key={event.id} event={event} today={today} list />)}</div> : <div className="event-empty"><h3>Our calendar is taking shape.</h3><p>Past events will appear here once they have taken place.</p></div>}
      </section>
    </div>
  </div>;
}
