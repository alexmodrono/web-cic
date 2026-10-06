import { notFound } from 'next/navigation';
import { getContent } from './content';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';

/** A plain text page from the Legal pages entry: paragraphs separated by blank lines, "## " for headings. */
export default async function LegalPage({ field }: { field: 'legalNotice' | 'privacy' }) {
  const { legal, settings } = await getContent();
  const text = legal[field]?.trim();
  if (!text) notFound();
  const title = field === 'legalNotice' ? legal.legalNoticeTitle : legal.privacyTitle;
  return <>
    <SiteHeader joinLabel={settings.joinLabel} />
    <main id="main-content" className="directory-page legal-page" tabIndex={-1}>
      <h1>{title}</h1>
      <div className="legal-text">{text.split(/\n\s*\n/).map((block, i) => block.startsWith('## ')
        ? <h2 key={i}>{block.slice(3).trim()}</h2>
        : <p key={i}>{block.trim()}</p>)}</div>
    </main>
    <SiteFooter settings={settings} legal={legal} />
  </>;
}
