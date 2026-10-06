import Link from 'next/link';
import type { About, Career, HistorySection } from '@/payload-types';
import MembershipChart from './MembershipChart';
import { lines } from './lines';
import { membershipSummary } from './club-history';
import './club-history.css';

const number = (value: number) => value.toLocaleString('en-GB');

export default function HistorySummary({ section, history, awards }: { section: HistorySection; history: About['membershipHistory']; awards: Career['awards'] }) {
  const points = history ?? [];
  const summary = membershipSummary(points);

  return <section id="history" className="history-summary section" aria-labelledby="history-summary-title">
    <div><p className="history-kicker">{section.kicker}</p><h2 id="history-summary-title">{lines(section.heading)}<br /><em>{section.accent}</em></h2><p>{section.text}</p><Link className="text-link" href="/history">{section.linkLabel} <span aria-hidden="true">↗</span></Link></div>
    <div className="history-summary-growth"><div className="history-summary-growth-top"><span>{section.chartLabel}</span>{summary && <span>{summary.first.period}—{summary.latest.period}</span>}</div>
      <div className="history-summary-figure">
        {summary && <p className="history-summary-headline"><strong>{number(summary.latest.members)}</strong><span>members · {summary.latest.period}</span></p>}
        <MembershipChart points={points} compact />
      </div>
      {summary && <dl className="history-summary-stats">
        {summary.multiple && <div><dt>the founding {number(summary.first.members)}</dt><dd>{summary.multiple}×</dd></div>}
        {summary.change !== null && <div><dt>{summary.since}</dt><dd>{summary.change > 0 ? '+' : ''}{number(summary.change)}</dd></div>}
        {!!awards?.length && <div><dt>{section.awardsLabel}</dt><dd>{awards.length}</dd></div>}
      </dl>}
    </div>
  </section>;
}
