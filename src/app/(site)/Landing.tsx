'use client';
import Image from 'next/image';
import { useEffect } from 'react';
import Link from 'next/link';
import ScrollFilm from '../film/ScrollFilm';
import UpcomingEvents from './UpcomingEvents';
import HistorySummary from './HistorySummary';
import PeopleGrid from './PeopleGrid';
import SiteHeader from './SiteHeader';
import FirmMarquee from './FirmMarquee';
import { lines } from './lines';
import FooterContactForm from './FooterContactForm';
import { contactTopics } from './contact-draft';
import { groupMembers } from './member-content';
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

export default function Landing({ content, today }: { content: LandingContent; today: string }) {
  const { hero, about, what, fund, historySection, eventsSection, careers, peopleSection, contact, settings, programmes, events, people } = content;
  // Upgrade the previous default while preserving headings written by editors.
  const defaultProgrammeHeading = what.heading === 'Curiosity, put' && what.accent === 'into practice.';
  const mail = `mailto:${settings.email}`;
  const { featured, board, featuredAlumni, alumni } = groupMembers(people);
  const alumniPreview = [...featuredAlumni, ...alumni].slice(0, 4);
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
            <Image className="hero-photo" src="/images/campus-poster.jpg" alt="The historic brick façade of Universidad Pontificia Comillas in Madrid" fill priority sizes="100vw" />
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
            <Image className="programme-photo" src="/talk-frames/hd/frame-096.webp" alt="A finance panel at Comillas" fill sizes="100vw" />
            <div className="programme-panel">
              <p className="eyebrow">{what.eyebrow || (ways[programmes.length] ? `${ways[programmes.length]} WAYS IN` : 'WAYS TO JOIN')}</p>
              <Heading id="what-title" heading={defaultProgrammeHeading ? 'Find your place' : what.heading} accent={defaultProgrammeHeading ? 'at CIC.' : what.accent} />
              <p className="programme-intro">{lines(what.tagline)}</p>
              <ol className="programme-paths" role="list">{programmes.map((p, i) => <li key={p.id}>
                <span className="number" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{p.title}</h3>
                  {p.audience && <p className="path-audience">{p.audience}</p>}
                  <p>{p.description}</p>
                  {p.selection && <div className="path-steps"><span>{what.stepsLabel}</span><ol role="list">{p.selection.split('\n').filter(Boolean).map((step) => <li key={step}>{step}</li>)}</ol></div>}
                </div>
              </li>)}</ol>
              <div className="programme-actions">
                <Link className="button light" href="/#contact">{what.enquireLabel} <Arrow /></Link>
                <a className="text-link" href="#fund">{what.fundLinkLabel} <span>↓</span></a>
              </div>
            </div>
          </section>
        </div>
      </div>
      <section id="fund" className="fund section">
        <div className="fund-heading reveal"><Heading heading={fund.heading} accent={fund.accent} /><div><p>{fund.lead}</p><p>{fund.body}</p></div></div>
        <div className="process reveal">{fund.steps?.map((step, i) => <div key={step.id ?? step.title}><span>{String(i + 1).padStart(2, '0')} <b>↗</b></span><h3>{step.title}</h3><p>{step.text}</p></div>)}</div>
        <div className="fund-note">{fund.universeLabel} <span>{fund.universe}</span></div>
      </section>
      <HistorySummary section={historySection} history={about.membershipHistory} awards={careers.awards} />
      <UpcomingEvents section={eventsSection} events={events} today={today} />
      <section id="who" className="people section">
        <div className="section-heading reveal"><Heading heading={peopleSection.heading} accent={peopleSection.accent} /><p>{lines(peopleSection.note)}</p></div>
        {featured.length > 0 && <section className="featured-members" aria-labelledby="home-featured-title">
          <h3 id="home-featured-title" className="member-preview-heading">{peopleSection.featuredLabel}</h3>
          <PeopleGrid people={featured.slice(0, 2)} summary featured />
        </section>}
        {board.length > 0 && <>
          <p className="board-label">{peopleSection.widerLabel}</p>
          <PeopleGrid people={board.slice(0, 4)} summary />
        </>}
        <div className="summary-link"><Link className="text-link" href="/members">{peopleSection.linkLabel} <Arrow /></Link></div>
      </section>
      <section id="careers" className="careers section" aria-labelledby="careers-title">
        <div className="intro reveal"><Heading id="careers-title" heading={careers.heading} accent={careers.accent} /><div><p>{careers.lead}</p><p>{careers.body}</p></div></div>
        <div id="alumni" className="alumni-showcase">
          <div className="alumni-showcase-heading">
            <div>
              <h3 id="home-alumni-title" className="member-preview-heading">{careers.alumniHeading}</h3>
              <p>{careers.alumniNote}</p>
            </div>
            <Link className="text-link" href="/members#alumni">{careers.alumniLinkLabel} <Arrow /></Link>
          </div>
          {alumniPreview.length > 0 && <PeopleGrid people={alumniPreview} compact />}
        </div>
        <FirmMarquee firms={careers.firms} label={careers.firmsLabel} more={careers.moreLabel} className="reveal" />
      </section>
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
