import type { Metadata } from 'next';
import Link from 'next/link';
import { getContent } from '../content';
import { lines } from '../lines';
import SiteHeader from '../SiteHeader';
import SiteFooter from '../SiteFooter';

export const dynamic = 'force-dynamic';

const title = 'The fund | Comillas Investment Club';
const description = 'How the Comillas Investment Club fund works: student research, sector teams and an investment committee managing real capital.';
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: '/fund' },
  openGraph: { title, description, url: '/fund', type: 'website', siteName: 'Comillas Investment Club', images: ['/images/campus-poster.jpg'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/images/campus-poster.jpg'] },
};

export default async function FundPage() {
  const { fund, settings, legal } = await getContent();
  return <>
    <SiteHeader joinLabel={settings.joinLabel} />
    <main id="main-content" className="fund-page" tabIndex={-1}>
      <section className="fund section" aria-labelledby="fund-title">
        <Link className="back-link" href="/">← Back to the club</Link>
        <div className="fund-heading"><h1 id="fund-title">{lines(fund.heading)}<br /><em>{fund.accent}</em></h1><div><p>{fund.lead}</p><p>{fund.body}</p></div></div>
        <div className="process">{fund.steps?.map((step, i) => <div key={step.id ?? step.title}><span>{String(i + 1).padStart(2, '0')} <b>↗</b></span><h3>{step.title}</h3><p>{step.text}</p></div>)}</div>
        <div className="fund-note">{fund.universeLabel} <span>{fund.universe}</span></div>
        <div className="fund-actions"><Link className="button light" href="/#programmes">See the programmes <span aria-hidden="true">↗</span></Link><Link className="text-link" href="/#contact">{settings.joinLabel} <span aria-hidden="true">↗</span></Link></div>
      </section>
    </main>
    <SiteFooter settings={settings} legal={legal} />
  </>;
}
