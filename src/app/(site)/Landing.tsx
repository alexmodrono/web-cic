'use client';
import Image from 'next/image';
import { Fragment, useEffect, useState } from 'react';
import ScrollFilm from '../film/ScrollFilm';
import type { About, Beyond, Career, Contact, Event, Fund, Hero, Media, PeopleSection, Person, Programme, Setting, WhatWeDo } from '@/payload-types';

export type LandingContent = {
  hero: Hero; about: About; what: WhatWeDo; fund: Fund; beyond: Beyond; careers: Career; peopleSection: PeopleSection; contact: Contact; settings: Setting;
  programmes: Programme[]; events: Event[]; people: Person[];
};

const NAV = ['About', 'What', 'Who', 'Fund', 'Careers', 'Contact'];

/** Renders editor line breaks as <br/>. */
const lines = (text: string) => text.split('\n').map((line, i, all) => <Fragment key={i}>{line}{i < all.length - 1 && <br />}</Fragment>);
const src = (media: number | Media | null | undefined) => (typeof media === 'object' && media?.url) || '';
const alt = (media: number | Media | null | undefined, fallback: string) => (typeof media === 'object' && media?.alt) || fallback;
const Arrow = () => <span>↗</span>;

function Heading({ heading, accent, id }: { heading: string; accent: string; id?: string }) {
  return <h2 id={id}>{lines(heading)}<br /><em>{accent}</em></h2>;
}

export default function Landing({ content }: { content: LandingContent }) {
  const { hero, about, what, fund, beyond, careers, peopleSection, contact, settings, programmes, events, people } = content;
  const mail = `mailto:${settings.email}`;
  const presidency = people.filter((p) => p.group === 'presidency');
  const board = people.filter((p) => p.group === 'board');
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: 0.08 });
    nodes.forEach((node) => observer.observe(node));
    // Near-square marks (shields, boxes) get more height than wide wordmarks. SVGs carry no stored size, so measure them here.
    const mark = (img: HTMLImageElement) => { if (img.naturalHeight && img.naturalWidth / img.naturalHeight < 1.6) img.parentElement?.classList.add('tall'); };
    document.querySelectorAll<HTMLImageElement>('.logo-track img').forEach((img) => (img.complete ? mark(img) : img.addEventListener('load', () => mark(img), { once: true })));
    return () => observer.disconnect();
  }, []);
  return <>
    <a className="skip" href="#about">Skip to content</a>
    <header>
      <a className="brand" href="#" aria-label="Comillas Investment Club home"><Image src="/images/crest.webp" alt="" width={48} height={48} /><span>COMILLAS<span>INVESTMENT CLUB</span></span></a>
      <nav aria-label="Main navigation" className={menu ? 'open' : ''}>{NAV.map((n) => <a key={n} href={'#' + n.toLowerCase()} onClick={() => setMenu(false)}>{n}</a>)}</nav>
      <a className="join-nav" href="#contact">{settings.joinLabel} <Arrow /></a>
      <button className="menu-toggle" aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? 'Close' : 'Menu'} <span>{menu ? '−' : '+'}</span></button>
    </header>
    <main>
      <div className="campus-sequence">
        <section className="hero" aria-labelledby="hero-title">
          <Image className="hero-photo" src="/images/campus-poster.jpg" alt="The historic brick façade of Universidad Pontificia Comillas in Madrid" fill priority sizes="100vw" />
          <ScrollFilm />
          <div className="hero-shade" />
          <div className="hero-top"><span>{hero.topLeft}</span><span>{hero.topRight}</span></div>
          <div className="hero-copy">
            <p className="eyebrow">{hero.eyebrow}</p>
            <h1 id="hero-title">{lines(hero.heading)} <em>{hero.accent}</em></h1>
            <div className="hero-bottom"><p>{lines(hero.tagline)}</p><a className="button light" href="#what">{hero.buttonLabel} <Arrow /></a></div>
          </div>
          <div className="hero-foot"><span>{hero.footLeft}</span><a href="#about">{hero.scrollHint} <span>↓</span></a></div>
        </section>
        <div id="about" className="about-anchor" />
        <section className="film-about" aria-labelledby="about-title">
          <p className="eyebrow">{about.label}</p>
          <div className="film-about-grid">
            <Heading id="about-title" heading={about.heading} accent={about.accent} />
            <div><p>{about.lead}</p><p>{about.body}</p><a className="text-link" href="#who">{about.linkLabel} <Arrow /></a></div>
          </div>
          <div className="film-stats">{about.stats?.map((s) => <div key={s.id ?? s.label}><strong>{s.value}</strong><span>{s.label}</span></div>)}</div>
        </section>
        <div id="what" className="what-anchor" />
        <section className="film-what" aria-labelledby="what-title">
          <p className="eyebrow">{what.label}</p>
          <div className="film-what-grid">
            <div><Heading id="what-title" heading={what.heading} accent={what.accent} /><p>{lines(what.tagline)}</p></div>
            <div className="programme-list">{programmes.map((p, i) => <details key={p.id} name="programme" open={i === 0}>
              <summary><span className="number">{String(i + 1).padStart(2, '0')}</span><h3>{p.title}</h3><span className="expand" aria-hidden="true" /></summary>
              <div className="programme-body"><h4>{p.summary}</h4><div><p>{p.description}</p>{p.tags && <span className="tags">{p.tags}</span>}<a className="text-link" href={mail + '?subject=' + encodeURIComponent(p.title + ' enquiry')}>{what.enquireLabel} <Arrow /></a></div></div>
            </details>)}</div>
          </div>
        </section>
      </div>
      <section id="fund" className="fund section">
        <div className="section-label">{fund.label}</div>
        <div className="fund-heading reveal"><Heading heading={fund.heading} accent={fund.accent} /><div><p>{fund.lead}</p><p>{fund.body}</p><a href={mail + '?subject=Investment%20fund%20enquiry'} className="text-link">{fund.linkLabel} <Arrow /></a></div></div>
        <div className="process reveal">{fund.steps?.map((step, i) => <div key={step.id ?? step.title}><span>{String(i + 1).padStart(2, '0')} <b>↗</b></span><h3>{step.title}</h3><p>{step.text}</p></div>)}</div>
        <div className="fund-note">{fund.universeLabel} <span>{fund.universe}</span></div>
      </section>
      <section className="events section">
        <div className="section-label">{beyond.label}</div>
        <div className="section-heading reveal"><Heading heading={beyond.heading} accent={beyond.accent} /><a className="text-link" href={beyond.linkUrl} target="_blank" rel="noreferrer">{beyond.linkLabel} <Arrow /></a></div>
        <div className="event-grid">{events.map((e) => <article key={e.id} className="reveal"><div className="event-image">{src(e.image) && <Image src={src(e.image)} alt={alt(e.image, e.title)} fill sizes="(max-width: 700px) 100vw, 33vw" />}</div><p className="eyebrow">{e.tag}</p><h3>{e.title}</h3><p>{e.text}</p></article>)}</div>
      </section>
      <section id="careers" className="careers section">
        <div className="section-label">{careers.label}</div>
        <div className="intro reveal"><Heading heading={careers.heading} accent={careers.accent} /><div><p>{careers.lead}</p><p>{careers.body}</p></div></div>
        <div className="logo-marquee reveal" role="region" aria-label={careers.firmsLabel}>
          <p className="eyebrow">{careers.firmsLabel}</p>
          <div className="logo-viewport"><div className="logo-track">{[0, 1].map((copy) => careers.firms?.map((f) => {
            const Tag = f.url ? 'a' : 'span';
            // eslint-disable-next-line @next/next/no-img-element
            const img = <img src={src(f.logo)} alt={copy === 0 ? f.name : ''} />;
            return <Tag key={`${copy}-${f.id ?? f.name}`} {...(f.url ? { href: f.url, target: '_blank', rel: 'noreferrer' } : {})} aria-hidden={copy === 1 || undefined} tabIndex={copy === 1 ? -1 : undefined}>{img}</Tag>;
          }))}</div></div>
        </div>
        <div className="recognition"><span>{careers.recognitionLabel}</span>{careers.awards?.map((a) => <p key={a.id ?? a.text}>{a.text}</p>)}</div>
      </section>
      <section id="who" className="people section">
        <div className="section-label">{peopleSection.label}</div>
        <div className="section-heading reveal"><Heading heading={peopleSection.heading} accent={peopleSection.accent} /><p>{lines(peopleSection.note)}</p></div>
        <div className="people-grid">{presidency.map((p) => <article className="reveal" key={p.id}><div className="portrait">{src(p.photo) && <Image src={src(p.photo)} alt={alt(p.photo, p.name)} fill sizes="(max-width: 700px) 100vw, 33vw" />}</div><h3>{p.name}</h3><p>{p.role}{p.linkedin && <> · <a href={p.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></>}</p></article>)}</div>
        {board.length > 0 && <>
          <p className="board-label">{peopleSection.widerLabel}</p>
          <div className="board-grid">{board.map((p) => <article className="reveal" key={p.id}><div className="portrait">{src(p.photo) ? <Image src={src(p.photo)} alt={alt(p.photo, p.name)} fill sizes="(max-width: 700px) 50vw, 25vw" /> : <span className="initials" aria-hidden="true">{p.name.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('')}</span>}</div><h3>{p.linkedin ? <a href={p.linkedin} target="_blank" rel="noreferrer">{p.name}</a> : p.name}</h3><p>{p.role}</p></article>)}</div>
        </>}
      </section>
      <section id="contact" className="contact section">
        <div className="section-label">{contact.label}</div>
        <div className="contact-main"><Heading heading={contact.heading} accent={contact.accent} /><div><p>{contact.text}</p><a className="button light" href={mail}>{contact.buttonLabel} <Arrow /></a></div></div>
        <a className="email" href={mail}>{settings.email} <Arrow /></a>
      </section>
    </main>
    <footer>
      <a className="brand" href="#"><Image src="/images/crest.webp" alt="Club crest" width={45} height={45} /><span>COMILLAS<span>INVESTMENT CLUB</span></span></a>
      <p>{settings.footerLocation}<br />{settings.footerTagline}</p>
      <div><a href={settings.instagram} target="_blank" rel="noreferrer">Instagram ↗</a><a href={settings.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="#">Back to top ↑</a></div>
      <small>© {new Date().getFullYear()} {settings.legal}</small>
    </footer>
  </>;
}
