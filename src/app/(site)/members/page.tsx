import type { Metadata } from 'next';
import Link from 'next/link';
import { getContent } from '../content';
import PeopleGrid from '../PeopleGrid';
import FirmMarquee from '../FirmMarquee';
import SiteHeader from '../SiteHeader';
import SiteFooter from '../SiteFooter';
import { groupMembers } from '../member-content';

export const dynamic = 'force-dynamic';

const title = 'Members | Comillas Investment Club';
const description = 'Meet the executive board and alumni of Comillas Investment Club. Explore their studies, professional experience and profiles.';
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: '/members' },
  openGraph: { title, description, url: '/members', type: 'website', siteName: 'Comillas Investment Club', images: ['/images/campus-poster.jpg'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/images/campus-poster.jpg'] },
};

export default async function MembersPage() {
  const { people, peopleSection, careers, about, settings, legal } = await getContent();
  const { featured, board, featuredAlumni, alumni } = groupMembers(people);
  const history = about.membershipHistory ?? [];

  return <>
    <SiteHeader joinLabel={settings.joinLabel} />
    <main id="main-content" className="directory-page members-page" tabIndex={-1}>
      <div className="page-intro">
        <Link className="back-link" href="/">← Back to the club</Link>
        <div className="page-intro-grid"><h1>Our members.</h1><div><p className="page-lead">{peopleSection.heading} {peopleSection.accent}</p><p>The people behind the club: a shared interest in finance, different perspectives and a community that continues beyond university.</p></div></div>
        <div className="page-jumps" aria-label="Member sections">{featured.length > 0 && <a href="#featured">Featured members <span aria-hidden="true">↓</span></a>}{(board.length > 0 || featured.length === 0) && <a href="#board">Executive board <span aria-hidden="true">↓</span></a>}<a href="#alumni">Alumni <span aria-hidden="true">↓</span></a>{history.length > 0 && <a href="#history">Club history <span aria-hidden="true">↓</span></a>}</div>
      </div>
      {featured.length > 0 && <section id="featured" className="member-section featured-members" aria-labelledby="featured-title">
        <div className="member-section-heading"><h2 id="featured-title">Featured members</h2></div>
        <PeopleGrid people={featured} featured />
      </section>}
      {(board.length > 0 || featured.length === 0) && <section id="board" className="member-section" aria-labelledby="board-title">
        <div className="member-section-heading"><h2 id="board-title">Executive board</h2><p>{peopleSection.note}</p></div>
        {board.length ? <PeopleGrid people={board} /> : <p className="event-empty">Member profiles will be shared here soon.</p>}
      </section>}
      <section id="alumni" className="member-section alumni-section" aria-labelledby="alumni-title">
        <div className="member-section-heading"><h2 id="alumni-title">Our alumni</h2><p>A lasting connection to the club.</p></div>
        <div className="alumni-intro"><p>{careers.lead}</p><p>{careers.body}</p></div>
        {featuredAlumni.length > 0 && <section className="featured-alumni" aria-labelledby="featured-alumni-title">
          <h3 id="featured-alumni-title" className="member-preview-heading">Featured alumni</h3>
          <PeopleGrid people={featuredAlumni} featured />
        </section>}
        {alumni.length > 0 && <>
          {featuredAlumni.length > 0 && <h3 className="member-preview-heading">More from our alumni community</h3>}
          <PeopleGrid people={alumni} compact />
        </>}
        <FirmMarquee firms={careers.firms} label={careers.firmsLabel} more={careers.moreLabel} />
        {featuredAlumni.length === 0 && alumni.length === 0 && <p className="event-empty">Alumni profiles will be shared soon.</p>}
      </section>
      {history.length > 0 && <section id="history" className="member-section community-history" aria-labelledby="history-title">
        <div className="member-section-heading"><h2 id="history-title">Our story so far.</h2><p>A community built over time</p></div>
        <p className="history-intro">{about.body}</p>
        <Link className="text-link" href="/history">Explore our history <span aria-hidden="true">↗</span></Link>
      </section>}
      <div className="member-invitation"><div><h2>Your next chapter.</h2><p>Be part of the Comillas Investment Club community.</p></div><Link className="button light" href="/#contact">{settings.joinLabel} <span aria-hidden="true">↗</span></Link></div>
    </main>
    <SiteFooter settings={settings} legal={legal} />
  </>;
}
