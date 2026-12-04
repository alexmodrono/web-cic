import Image from 'next/image';
import Link from 'next/link';
import QRCode from 'qrcode';
import type { Legal, Setting } from '@/payload-types';
import FooterContactForm from './FooterContactForm';
import { lines } from './lines';
import { contactTopics } from './contact-draft';
import { socialIcons } from './social-icons';
import { socialName } from '@/payload/social';


const pages = [
  { label: 'Home', href: '/' },
  { label: 'Fund', href: '/fund' },
  { label: 'History', href: '/history' },
  { label: 'Events', href: '/events' },
  { label: 'Members', href: '/members' },
];
const club = [
  { label: 'Programmes', href: '/#programmes' },
  { label: 'Executive board', href: '/members#board' },
  { label: 'Beyond the classroom', href: '/events#beyond' },
  { label: 'Alumni', href: '/members#alumni' },
];

// Line icons for the contact details, in the text colour.
const line = { width: 17, height: 17, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true };
const Mail = () => <svg {...line}><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="m3.5 6 8.5 7 8.5-7" /></svg>;
const Pin = () => <svg {...line}><path d="M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21Z" /><circle cx="12" cy="9.8" r="2.3" /></svg>;
const WhatsApp = ({ size = 22 }: { size?: number }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>;

/** `showForm` is off on the homepage, whose contact section carries the form. */
export default async function SiteFooter({ settings, legal, showForm = true }: { settings: Setting; legal: Legal; showForm?: boolean }) {
  const mail = `mailto:${settings.email}`;
  // High error correction leaves room for the WhatsApp mark over the code's centre.
  const qr = settings.whatsappUrl ? await QRCode.toString(settings.whatsappUrl, { type: 'svg', margin: 0, errorCorrectionLevel: 'H', color: { dark: '#002147', light: '#f3eada' } }) : null;
  // Legal pages are linked only once an admin has written them.
  const legalLinks = [
    legal.legalNotice?.trim() && { label: legal.legalNoticeTitle, href: '/legal-notice' },
    legal.privacy?.trim() && { label: legal.privacyTitle, href: '/privacy' },
  ].filter((link): link is { label: string; href: string } => !!link);

  return <footer className="site-footer">
    {/* Write to us and WhatsApp open the footer; the brand, links and building close it. */}
    {(showForm || qr) && <div className={`footer-reach${showForm && qr ? '' : ' footer-reach-single'}`}>
      {showForm && <section aria-labelledby="footer-write"><h2 id="footer-write">{settings.contactHeading}</h2><p className="footer-reach-text">{settings.contactText}</p><FooterContactForm email={settings.email} topics={contactTopics(settings.contactTopics)} /></section>}
      {qr && settings.whatsappUrl && <section className="footer-whatsapp" aria-labelledby="footer-whatsapp">
        <div className="footer-qr" aria-hidden="true"><div dangerouslySetInnerHTML={{ __html: qr }} /><span><WhatsApp size={20} /></span></div>
        <div>
          <h2 id="footer-whatsapp">{settings.whatsappHeading}</h2>
          <p className="footer-reach-text">{settings.whatsappText}</p>
          <a className="button light footer-whatsapp-button" href={settings.whatsappUrl} target="_blank" rel="noreferrer"><WhatsApp size={18} /> Open WhatsApp <span aria-hidden="true">↗</span></a>
        </div>
      </section>}
    </div>}
    <div className="footer-grid">
      <div className="footer-brand">
        <Link className="brand" href="/" aria-label="Comillas Investment Club home"><Image src="/images/crest.webp" alt="" width={52} height={52} /><span>COMILLAS<span>INVESTMENT CLUB</span></span></Link>
        <p className="footer-tagline">{settings.footerTagline}</p>
        <ul className="footer-contact">
          <li><Mail /><a href={mail}>{settings.email}</a></li>
          <li><Pin /><a href={settings.mapsUrl} target="_blank" rel="noreferrer" className="footer-address">{lines(settings.address)}<span className="footer-map-link">Open in Maps <span aria-hidden="true">↗</span></span></a></li>
        </ul>
        {!!settings.socialLinks?.length && <div className="footer-social">
          {settings.socialLinks.map((link) => <a key={link.id ?? link.url} href={link.url} target="_blank" rel="noreferrer" aria-label={socialName(link)}>{socialIcons[link.platform] ?? socialIcons.other}</a>)}
        </div>}
      </div>
      <nav aria-labelledby="footer-explore"><h2 id="footer-explore">{settings.footerExploreLabel}</h2><ul>{pages.map(({ label, href }) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul></nav>
      <nav aria-labelledby="footer-club"><h2 id="footer-club">{settings.footerClubLabel}</h2><ul>{club.map(({ label, href }) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul></nav>
      <div className="footer-join"><h2>{settings.footerJoinHeading}</h2><p>{settings.footerJoinText}</p><Link className="button light" href="/#contact">{settings.joinLabel} <span aria-hidden="true">↗</span></Link></div>
    </div>
    {/* The Comillas building on Alberto Aguilera closes every page. Decorative, so it has no alternative text.
        Phones get a light raster of the corner tower, the part they show; larger screens the vector. */}
    <div className="footer-art">
      <picture>
        <source media="(max-width: 700px)" srcSet="/images/campus-illustration-tower-800.webp 800w, /images/campus-illustration-tower-1400.webp 1400w" sizes="100vw" />
        <img src="/images/campus-illustration.svg" alt="" width={1376} height={652} loading="lazy" decoding="async" />
      </picture>
    </div>
    {/* The building stands on this cream base, which ends the page. */}
    <div className="footer-base">
      <small>© {new Date().getFullYear()} {settings.legal}</small>
      <div>{legalLinks.map(({ label, href }) => <Link key={href} href={href}>{label}</Link>)}<a href="#">Back to top <span aria-hidden="true">↑</span></a></div>
    </div>
  </footer>;
}
