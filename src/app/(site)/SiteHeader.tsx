'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, useState } from 'react';

// One link per page. Sections of the landing page are reached from the page itself.
const links = [
  { label: 'Home', href: '/' },
  { label: 'Fund', href: '/fund' },
  { label: 'History', href: '/history' },
  { label: 'Events', href: '/events' },
  { label: 'Members', href: '/members' },
];

export default function SiteHeader({ joinLabel }: { joinLabel: string }) {
  const pathname = usePathname();
  const isCurrent = (href: string) => (href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`));
  const [menu, setMenu] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return <>
    <a className="skip" href="#main-content">Skip to content</a>
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && menu) { setMenu(false); toggle.current?.focus(); }
    }}>
      <Link className="brand" href="/" aria-label="Comillas Investment Club home" onClick={() => setMenu(false)}>
        <Image src="/images/crest.webp" alt="" width={48} height={48} />
        <span>COMILLAS<span>INVESTMENT CLUB</span></span>
      </Link>
      <nav id="main-navigation" aria-label="Main navigation" className={menu ? 'open' : ''}>
        {links.map(({ label, href }) => <Link key={href} href={href} aria-current={isCurrent(href) ? 'page' : undefined} onClick={() => setMenu(false)}>{label}</Link>)}
      </nav>
      <Link className="join-nav" href="/#contact">{joinLabel} <span aria-hidden="true">↗</span></Link>
      <button ref={toggle} type="button" className="menu-toggle" aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-controls="main-navigation" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? 'Close' : 'Menu'} <span aria-hidden="true">{menu ? '−' : '+'}</span></button>
    </header>
  </>;
}
