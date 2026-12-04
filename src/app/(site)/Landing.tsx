'use client';
import Image from 'next/image';
import { useEffect } from 'react';
import Link from 'next/link';
import ScrollFilm from '../film/ScrollFilm';
import { campusFrame, talkFrame } from '../film/clips';
import SiteHeader from './SiteHeader';
import { lines } from './lines';
import FooterContactForm from './FooterContactForm';
import { contactTopics } from './contact-draft';
import type { About, Beyond, Career, Contact, Legal, Event, EventsSection, Fund, Hero, HistorySection, PeopleSection, Person, Programme, Setting, WhatWeDo } from '@/payload-types';

export type LandingContent = {
  hero: Hero; about: About; what: WhatWeDo; fund: Fund; historySection: HistorySection; eventsSection: EventsSection; beyond: Beyond; careers: Career; peopleSection: PeopleSection; contact: Contact; settings: Setting; legal: Legal;
  programmes: Programme[]; events: Event[]; people: Person[];
};

const Arrow = () => <span>↗</span>;
const ways: Record<number, string> = { 2: 'TWO', 3: 'THREE', 4: 'FOUR', 5: 'FIVE' };

function Heading({ heading, accent, id }: { heading: string; accent: string; id?: string }) {
  return <h2 id={id}>{lines(heading)}<br /><em>{accent}</em></h2>;
}

export default function Landing({ content }: { content: LandingContent }) {
  const { hero, about, what, contact, settings, programmes } = content;
  // Upgrade the previous default while preserving headings written by editors.
  const defaultProgrammeHeading = what.heading === 'Curiosity, put' && what.accent === 'into practice.';
  const mail = `mailto:${settings.email}`;
  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: 0.08 });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  return <>
    <SiteHeader joinLabel={settings.joinLabel} />
    <main id="main-content" tabIndex={-1}>
      <div className="campus-sequence">
        <div className="campus-journey">
          <section className="hero" aria-labelledby="hero-title">
            <picture>
              <source media="(max-aspect-ratio: 3/4)" srcSet={campusFrame(0, 'pt')} />
              <Image className="hero-photo" src={campusFrame(0, 'md')} alt="The historic brick façade of Universidad Pontificia Comillas in Madrid" fill unoptimized loading="eager" fetchPriority="high" />
            </picture>
            <ScrollFilm />
            <div className="hero-shade" />
            <div className="hero-top"><span>{hero.topLeft}</span><span>{hero.topRight}</span></div>
            <div className="hero-copy">
              <p className="eyebrow">{hero.eyebrow}</p>
              <h1 id="hero-title">{lines(hero.heading)} <em>{hero.accent}</em></h1>
              <div className="hero-bottom"><p>{lines(hero.tagline)}</p><a className="button light" href="#programmes">{hero.buttonLabel} <Arrow /></a></div>
            </div>
            <div className="hero-foot"><span>{hero.footLeft}</span><a href="#about">{hero.scrollHint} <span>↓</span></a></div>
          </section>
          <div id="about" className="about-anchor" />
          <section className="film-about" aria-labelledby="about-title">
            <div className="film-about-grid">
              <Heading id="about-title" heading={about.heading} accent={about.accent} />
              <div><p>{about.lead}</p><p>{about.body}</p><Link className="text-link" href="/members">{about.linkLabel} <Arrow /></Link></div>
            </div>
            <div className="film-stats">{about.stats?.map((s) => <div key={s.id ?? s.label}><strong>{s.value}</strong><span>{s.label}</span></div>)}</div>
          </section>
        </div>
        <div id="programmes" className="programme-anchor"><span id="what" /></div>
        <div className="programme-stage">
          <section className="film-programmes" aria-labelledby="what-title">
            <Image className="programme-photo" src={talkFrame(95, 'hd')} alt="A finance panel at Comillas" fill sizes="100vw" />
            <div className="programme-panel">
              <p className="eyebrow">{what.eyebrow || (ways[programmes.length] ? `${ways[programmes.length]} WAYS IN` : 'WAYS TO JOIN')}</p>
              <Heading id="what-title" heading={defaultProgrammeHeading ? 'Find your place' : what.heading} accent={defaultProgrammeHeading ? 'at CIC.' : what.accent} />
              <p className="programme-intro">{lines(what.tagline)}</p>
              <ol className="programme-paths" role="list">{programmes.map((p, i) => <li key={p.id}>
                <span className="number" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                </div>
              </li>)}</ol>
              <div className="programme-actions">
                <Link className="button light" href="/#contact">{what.enquireLabel} <Arrow /></Link>
                <Link className="text-link" href="/fund">{what.fundLinkLabel} <Arrow /></Link>
              </div>
            </div>
          </section>
        </div>
      </div>
      <section id="contact" className="contact section">
        <div className="contact-main">
          <div><Heading heading={contact.heading} accent={contact.accent} /><p>{contact.text}</p><a className="button light" href={mail}>{contact.buttonLabel} <Arrow /></a></div>
          <div className="contact-form"><h3>{settings.contactHeading}</h3><p>{settings.contactText}</p><FooterContactForm email={settings.email} topics={contactTopics(settings.contactTopics)} /></div>
        </div>
        {/* The email address and social links follow directly below, in the footer. */}
      </section>
    </main>
  </>;
}
