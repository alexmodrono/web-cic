import assert from 'node:assert/strict';
import test from 'node:test';
import { allEvents, calendarMonth, eventDay, madridDate, shiftMonth, upcomingEvents } from './event-dates.ts';

test('dates use Madrid time across midnight and daylight-saving changes', () => {
  assert.equal(madridDate(new Date('2026-09-28T22:30:00Z')), '2026-09-29');
  assert.equal(eventDay({ date: '2026-01-01T23:30:00Z' }), '2026-01-02');
  assert.equal(eventDay({ date: '2026-03-29T22:30:00Z' }), '2026-03-30');
  assert.equal(eventDay({ date: '2026-10-25T22:30:00Z' }), '2026-10-25');
  assert.equal(eventDay({ date: 'invalid' }), null);
  assert.equal(eventDay({ date: null }), null);
});

test('upcoming includes today and future years, ordered soonest first, excluding undated records', () => {
  const events = [
    { id: 'next-year', date: '2027-01-04T00:00:00Z' },
    { id: 'past', date: '2026-09-28T00:00:00Z' },
    { id: 'next-month', date: '2026-10-01T00:00:00Z', year: 2025 },
    { id: 'undated', year: 2027 },
    { id: 'today', date: '2026-09-28T22:30:00Z' },
    { id: 'invalid', date: 'invalid' },
  ];
  assert.deepEqual(upcomingEvents(events, '2026-09-29').map((event) => event.id), ['today', 'next-month', 'next-year']);
  assert.equal(events[0].id, 'next-year');
});

test('all events retains upcoming, past, year-only and undated records without mutating content order', () => {
  const events = [
    { id: 'undated' },
    { id: 'year-only', year: 2025 },
    { id: 'past', date: '2025-04-04T00:00:00Z' },
    { id: 'future', date: '2027-04-04T00:00:00Z', year: 2024 },
  ];
  assert.deepEqual(allEvents(events).map((event) => event.id), ['future', 'past', 'year-only', 'undated']);
  assert.equal(events[0].id, 'undated');
  assert.deepEqual(upcomingEvents([], '2026-09-29'), []);
});

test('calendar uses Monday-first weeks and handles leap years and six-week months', () => {
  assert.equal(calendarMonth('2026-09')[0], null);
  assert.equal(calendarMonth('2026-09')[1], '2026-09-01');
  assert.equal(calendarMonth('2024-02').filter(Boolean).length, 29);
  assert.equal(calendarMonth('2025-02').filter(Boolean).length, 28);
  assert.equal(calendarMonth('2026-03').length, 42);
  assert.equal(calendarMonth('2026-06')[0], '2026-06-01');
  assert.equal(shiftMonth('2026-12', 1), '2027-01');
  assert.equal(shiftMonth('2026-01', -1), '2025-12');
});
