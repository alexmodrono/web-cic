import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getContent } from '../content';
import ClubHistory from '../ClubHistory';
import SiteHeader from '../SiteHeader';
import SiteFooter from '../SiteFooter';

export const dynamic = 'force-dynamic';

const title = 'History | Comillas Investment Club';
const description = 'Fifteen students founded CIC in 2019. Explore the people, stock pitch competitions and investment research that built Comillas Investment Club.';
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: '/history' },
  openGraph: { title, description, url: '/history', type: 'website', siteName: 'Comillas Investment Club', images: ['/images/finance-evening.webp'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/images/finance-evening.webp'] },
};

export default async function HistoryPage() {
  const { about, careers, settings, legal } = await getContent();
  const latest = about.membershipHistory?.at(-1);
  return <>
    <SiteHeader joinLabel={settings.joinLabel} />
    <main id="main-content" className="directory-page history-page" tabIndex={-1}>
      <div className="history-masthead"><Link className="back-link" href="/">← Back to the club</Link><span>OUR HISTORY / EST. 2019</span></div>
      <div className="history-hero">
        <div className="history-hero-copy"><p className="history-kicker">COMILLAS INVESTMENT CLUB</p><h1>It started with<br /><em>15 students.</em></h1><p>{latest ? <>By {latest.period === 'Sep 2026' ? 'September 2026' : latest.period}, there were {latest.members.toLocaleString('en-GB')}.</> : 'A student society built around a shared interest in finance.'} This is how a small society became a place to study markets, test ideas and meet the people working in them.</p><a className="text-link" href="#milestones">Read our story <span aria-hidden="true">↓</span></a></div>
        <figure className="history-hero-photo"><div><Image src="/images/finance-evening.webp" alt="Students in the audience at a club finance event" fill sizes="(max-width: 700px) 88vw, 46vw" preload /></div><figcaption><span>FROM THE CLUB ARCHIVE</span>Students first. Always.</figcaption></figure>
      </div>
      <ClubHistory history={about.membershipHistory} awards={careers.awards} />
      <div className="history-invitation"><div><p className="history-kicker">THERE’S A SEAT FOR YOU</p><h2>Come with questions.</h2><p>You don’t need a finance background. Just an interest in finding out more.</p></div><Link className="button" href="/#contact">{settings.joinLabel} <span aria-hidden="true">↗</span></Link></div>
    </main>
    <SiteFooter settings={settings} legal={legal} />
  </>;
}
