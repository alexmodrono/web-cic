import Image from 'next/image';
import Link from 'next/link';
import type { About, Career } from '@/payload-types';
import ClubAwards from './ClubAwards';
import MembershipChart from './MembershipChart';
import './club-history.css';

const number = (value: number) => value.toLocaleString('en-GB');

export default function ClubHistory({ history, awards }: {
  history: About['membershipHistory'];
  awards: Career['awards'];
}) {
  const points = history ?? [];
  const earlyYears = points.filter(({ period }) => ['2020', '2021', '2022', '2023'].includes(period));
  const hasCompetitionResults = ['2nd place · Sora Capital Stock Pitch, 2024', '2nd place · BBVA Stock Pitch Iberia, 2024'].every((result) => awards?.some(({ text }) => text === result));
  const hasClubAward = awards?.some(({ text }) => /Best ICADE Business Club.*2025/.test(text));

  return <div id="history" className="history-detail">
    <MembershipChart points={points} />
    <div id="milestones" className="history-archive">
      <aside className="history-index" aria-label="History chapters">
        <p className="history-kicker">THE STORY SO FAR</p>
        <a href="#beginnings"><span>01</span><div>The beginnings<small>2019–2023</small></div></a>
        <a href="#beyond-campus"><span>02</span><div>Beyond campus<small>2024–2025</small></div></a>
        <a href="#club-today"><span>03</span><div>The club today<small>2026–27</small></div></a>
      </aside>
      <div className="history-chapters">
        <section id="beginnings" className="history-chapter" aria-labelledby="beginnings-title">
          <div className="history-chapter-meta"><span>01 / THE BEGINNINGS</span><span>2019–2023</span></div>
          <h2 id="beginnings-title">Finance found a home<br />at Comillas.</h2>
          <div className="history-origin-grid">
            <div className="history-copy"><p className="history-standfirst">In 2019, fifteen students founded the university’s first financial society.</p><p>Comillas Investment Club began at Universidad Pontificia Comillas in Madrid, bringing students with a shared interest in finance into one society.</p><p>The next few years changed the scale of the club. Successive cohorts joined the founding group, building the student community behind today’s conferences, competitions and mentoring.</p></div>
            <figure className="history-photo history-campus"><div><Image src="/images/campus.webp" alt="The brick façade of Universidad Pontificia Comillas in Madrid" fill sizes="(max-width: 700px) 88vw, 28vw" /></div><figcaption><span>01 / COMILLAS, MADRID</span>The place we call home.</figcaption></figure>
          </div>
          {!!earlyYears.length && <dl className="history-early-years" aria-label="Early membership growth">{earlyYears.map(({ period, members }) => <div key={period}><dt>{period}</dt><dd>{number(members)}<span>members</span></dd></div>)}</dl>}
        </section>
        <section id="beyond-campus" className="history-chapter" aria-labelledby="beyond-campus-title">
          <div className="history-chapter-meta"><span>02 / BEYOND CAMPUS</span><span>2024–2025</span></div>
          <h2 id="beyond-campus-title">Taking our ideas<br />into the room.</h2>
          <div className="history-copy history-copy-columns">
            <p className="history-standfirst">{hasCompetitionResults ? 'In 2024, CIC teams earned second place in both the Sora Capital Stock Pitch and BBVA Stock Pitch Iberia.' : 'Competitions gave students a reason to take their research further: build a thesis, make the case and defend it.'}</p>
            <p>{hasClubAward ? 'In 2025, CIC was named Best ICADE Business Club. That April, a private equity round table brought professionals from Blackstone, CVC, EQT and KKR into conversation with students, in partnership with SS&C Intralinks.' : 'In April 2025, a private equity round table brought professionals from Blackstone, CVC, EQT and KKR into conversation with students, in partnership with SS&C Intralinks.'}</p>
          </div>
          <figure className="history-photo history-panel"><div><Image src="/images/private-equity.webp" alt="Students listening to an investment banking panel with finance professionals" fill sizes="(max-width: 700px) 88vw, 65vw" /></div><figcaption><span>02 / FROM THE CLUB ARCHIVE</span>Investment banking, in conversation.</figcaption></figure>
          <ClubAwards awards={awards} />
        </section>
        <section id="club-today" className="history-chapter" aria-labelledby="club-today-title">
          <div className="history-chapter-meta"><span>03 / THE CLUB TODAY</span><span>2026–27</span></div>
          <h2 id="club-today-title">Learn the craft.<br /><em>Make the investment.</em></h2>
          <div className="history-copy history-copy-columns"><p className="history-standfirst">The CIC–Azvalor fund gives selected students responsibility for real investment research and real capital.</p><p>Analysts learn valuation and modelling; associates develop sector expertise and defend their investment theses. Industry heads guide the research, and a committee with invited alumni evaluates the ideas. The 2026–27 programme spans five sectors.</p></div>
          <div className="history-fund-path" aria-label="The fund’s investment process"><div><span>01 / LEARN</span><h3>Analysts</h3><p>Valuation, modelling<br />and research.</p></div><span className="history-path-arrow" aria-hidden="true">→</span><div><span>02 / DEVELOP</span><h3>Associates</h3><p>Sector expertise.<br />An investment thesis.</p></div><span className="history-path-arrow" aria-hidden="true">→</span><div><span>03 / EVALUATE</span><h3>Committee</h3><p>Industry heads<br />and invited alumni.</p></div></div>
          <div className="history-today-footer"><p>Beyond the fund, membership connects students to conferences, competitions, internships and alumni who have sat in the same seats.</p><Link className="text-link" href="/members">Meet the community <span aria-hidden="true">↗</span></Link></div>
        </section>
        <p className="history-source">Membership and the 2026–27 programme: CIC presentation. Events, photographs and honours: club archive. Photographs from the club archive; dates unrecorded.</p>
      </div>
    </div>
  </div>;
}
