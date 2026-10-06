'use client';

import { useState } from 'react';
import type { Event } from '@/payload-types';
import EventCard from './EventCard';
import { allEvents, calendarMonth, eventDay, formatDay, shiftMonth, upcomingEvents } from './event-dates';

const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const monthFormatter = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });

export default function EventsBrowser({ events, today }: { events: Event[]; today: string }) {
  const [month, setMonth] = useState(today.slice(0, 7));
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const upcoming = upcomingEvents(events, today);
  const archive = allEvents(events).filter((event) => !selectedDay || eventDay(event) === selectedDay);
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
            aria-controls="all-events"
            onClick={() => setSelectedDay(selectedDay === day ? null : day)}
          >{Number(day.slice(-2))}</button> : <span key={`empty-${index}`} />)}
        </div>
        <p className="calendar-key"><span aria-hidden="true" /> Event scheduled</p>
        <p className="calendar-help">Choose a date to filter the full event list.</p>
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
      <section id="all-events" className="all-events" aria-labelledby="all-events-title">
        <div className="event-list-heading"><h2 id="all-events-title">All events</h2><span>{archive.length} event{archive.length === 1 ? '' : 's'}</span></div>
        <p className="event-list-intro">The full collection of upcoming events and past experiences.</p>
        <div role="status" className="event-filter-status">{selectedDay && <p>Showing {formatDay(selectedDay)} <button type="button" onClick={() => setSelectedDay(null)}>Show all events</button></p>}</div>
        {archive.length ? <div className="event-list">{archive.map((event) => <EventCard key={event.id} event={event} today={today} list />)}</div> : <div className="event-empty"><h3>{selectedDay ? 'No events on this date.' : 'Our calendar is taking shape.'}</h3><p>{selectedDay ? 'Choose another day, or clear the date filter to explore every event.' : 'Published events will appear here as they are announced.'}</p></div>}
      </section>
    </div>
  </div>;
}
