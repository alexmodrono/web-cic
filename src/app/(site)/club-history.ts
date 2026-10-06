import type { About, Career } from '@/payload-types';

export type MembershipPoint = NonNullable<About['membershipHistory']>[number];

export function membershipMetrics(points: MembershipPoint[], index: number) {
  const current = points[index];
  const previous = points[index - 1];
  const base = points[0]?.members ?? 0;
  const change = current && previous ? current.members - previous.members : null;
  return {
    change,
    changePercent: change !== null && previous.members > 0 ? change / previous.members * 100 : null,
    multiple: current && base > 0 ? current.members / base : null,
  };
}

/** The latest snapshot set against the founding cohort and the snapshot before it. */
export function membershipSummary(points: MembershipPoint[]) {
  const first = points[0];
  const latest = points.at(-1);
  const previous = points.at(-2);
  if (!first || !latest || first === latest) return null;
  const year = (period: string) => period.match(/\b\d{4}\b/)?.[0];
  return {
    first, latest,
    multiple: first.members > 0 ? Math.round(latest.members / first.members) : null,
    change: previous ? latest.members - previous.members : null,
    // Two snapshots can share a year (2026 and Sep 2026); name the earlier one so the change is not misread.
    since: previous ? (year(previous.period) === year(latest.period) ? `since the earlier ${year(previous.period)} count` : `since ${previous.period}`) : null,
  };
}

export type HistoryEntry = {
  period: string;
  year: number | null;
  members?: number;
  awards: string[];
};

/** Keep separate snapshots in the same year; place honours on the annual entry. */
export function clubHistory(history: About['membershipHistory'], awards: Career['awards']) {
  const entries: HistoryEntry[] = (history ?? []).map(({ period, members }) => ({
    period,
    year: Number(period.match(/\b\d{4}\b/)?.[0]) || null,
    members,
    awards: [],
  }));
  const undatedAwards: string[] = [];

  for (const { text } of awards ?? []) {
    const year = Number(text.match(/,\s*(\d{4})\s*$/)?.[1]);
    if (!year) { undatedAwards.push(text); continue; }
    let entry = entries.find((point) => point.period === String(year)) ?? entries.find((point) => point.year === year);
    if (!entry) {
      entry = { period: String(year), year, awards: [] };
      entries.push(entry);
    }
    entry.awards.push(text.replace(/,\s*\d{4}\s*$/, ''));
  }

  // Stable sorting preserves the presentation's two distinct 2026 snapshots.
  entries.sort((a, b) => (a.year ?? Infinity) - (b.year ?? Infinity));
  return { entries, undatedAwards };
}
