'use client';

import dynamic from 'next/dynamic';
import { membershipMetrics, type MembershipPoint } from './club-history';

const MembershipBars = dynamic(() => import('./MembershipBars'), {
  ssr: false,
  loading: () => <div className="membership-chart-loading" role="status">Loading membership chart…</div>,
});
const number = (value: number) => value.toLocaleString('en-GB', { maximumFractionDigits: 1 });

export default function MembershipChart({ points, compact = false }: { points: MembershipPoint[]; compact?: boolean }) {
  const first = points[0];
  const latest = points.at(-1);
  if (!latest) return <p className="event-empty">Membership snapshots will be shared here soon.</p>;

  const description = points.map(({ period, members }) => `${period}: ${number(members)} members`).join('; ');
  if (compact) return <div className="membership-plot membership-plot-compact" role="img" aria-label={`Club membership. ${description}`}><MembershipBars points={points} compact /></div>;

  return <section id="growth" className="membership-chart" aria-labelledby="membership-chart-title">
    <div className="membership-chart-heading">
      <div><p className="history-kicker">THE CLUB, IN NUMBERS</p><h2 id="membership-chart-title">How the club grew.</h2><p>Membership from {first.period} to {latest.period}.</p></div>
      <div className="membership-latest"><strong>{number(latest.members)}</strong><span>members · {latest.period}</span></div>
    </div>
    <div className="membership-plot" role="img" aria-label={`Bar chart of recorded club membership. ${description}`}><MembershipBars points={points} /></div>
    <div className="membership-chart-footer"><p><span><i aria-hidden="true" /> {latest.period}</span><span><i className="earlier" aria-hidden="true" /> Earlier snapshots</span></p><span>Hover or tap a bar for details</span></div>
    <details className="membership-data"><summary>Explore the data <span aria-hidden="true">+</span></summary>
      <table><caption>Recorded membership snapshots</caption><thead><tr><th scope="col">Period</th><th scope="col">Members</th><th scope="col">Change</th></tr></thead>
        <tbody>{points.map((point, index) => {
          const { change } = membershipMetrics(points, index);
          return <tr key={point.id ?? point.period}><th scope="row">{point.period}</th><td>{number(point.members)}</td><td>{change === null ? '—' : `${change > 0 ? '+' : ''}${number(change)}`}</td></tr>;
        })}</tbody>
      </table>
    </details>
    <p className="history-source">CIC 2026–27 presentation, slide 4. The two 2026 bars are separate recorded snapshots.</p>
  </section>;
}
