import type { Event } from '@/payload-types';

const dayFormatter = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit' });
const displayFormatter = new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric' });

export const madridDate = (date: Date) => dayFormatter.format(date);

export function eventDay(event: Pick<Event, 'date'>): string | null {
  if (!event.date) return null;
  const date = new Date(event.date);
  return Number.isNaN(date.getTime()) ? null : madridDate(date);
}

export const formatDay = (day: string) => displayFormatter.format(new Date(`${day}T12:00:00Z`));

export function upcomingEvents(events: Event[], today: string): Event[] {
  return events.filter((event) => {
    const day = eventDay(event);
    return day !== null && day >= today;
  }).sort((a, b) => eventDay(a)!.localeCompare(eventDay(b)!));
}

// Keep year-only and undated records in the archive without inventing a confirmed date.
export function allEvents(events: Event[]): Event[] {
  const key = (event: Event) => eventDay(event) ?? (event.year ? `${event.year}-00-00` : '');
  return [...events].sort((a, b) => key(b).localeCompare(key(a)));
}

export function calendarMonth(month: string): (string | null)[] {
  const [year, index] = month.split('-').map(Number);
  const offset = (new Date(Date.UTC(year, index - 1, 1)).getUTCDay() + 6) % 7;
  const count = new Date(Date.UTC(year, index, 0)).getUTCDate();
  return Array.from({ length: Math.ceil((offset + count) / 7) * 7 }, (_, cell) => {
    const day = cell - offset + 1;
    return day < 1 || day > count ? null : `${month}-${String(day).padStart(2, '0')}`;
  });
}

export function shiftMonth(month: string, direction: number): string {
  const [year, index] = month.split('-').map(Number);
  return new Date(Date.UTC(year, index - 1 + direction, 1)).toISOString().slice(0, 7);
}
