import Image from 'next/image';
import type { Organisation, Person } from '@/payload-types';

/** Populated library entries; an entry deleted from the library drops out. */
const entries = (list: Person['companies']) => (list ?? []).filter((item): item is Organisation => typeof item === 'object' && item !== null);

function Logos({ items, label, className }: { items: Organisation[]; label: string; className: string }) {
  return <ul className={className} aria-label={label}>{items.map((organisation) => {
    const logo = typeof organisation.logo === 'object' ? organisation.logo : null;
    return <li key={organisation.id} title={organisation.name}>{logo?.url
      // SVG wordmarks use their intrinsic proportions, including uploads without stored dimensions.
      // eslint-disable-next-line @next/next/no-img-element
      ? <img src={logo.url} alt={organisation.name} loading="lazy" />
      : <span>{organisation.name}</span>}</li>;
  })}</ul>;
}

export default function PeopleGrid({ people, summary = false, featured = false, compact = false }: { people: Person[]; summary?: boolean; featured?: boolean; compact?: boolean }) {
  return <div className={`board-grid${featured ? ' featured-grid' : ''}${compact ? ' compact-grid' : ''}`}>{people.map((person) => {
    const photo = typeof person.photo === 'object' ? person.photo : null;
    const companies = entries(person.companies);
    return <article key={person.id}>
      <div className="portrait">{photo?.url ? <Image src={photo.url} alt={photo.alt || person.name} fill sizes={compact ? '(max-width: 700px) 104px, 128px' : featured ? '(max-width: 700px) 88vw, 40vw' : '(max-width: 700px) 44vw, (max-width: 1000px) 29vw, 21vw'} /> : <span className="initials" aria-hidden="true">{person.name.split(' ').filter(Boolean).slice(0, 2).map((word) => word[0]).join('')}</span>}</div>
      <h3>{person.name}</h3>
      {person.role && <p className="person-role">{person.role}</p>}
      {!summary && person.studies && <p className="person-studies">{person.studies}</p>}
      {/* Alumni cards keep companies on the card's foot; board profiles list them under their studies. */}
      {!summary && compact && companies.length > 0 && <Logos items={companies} label="Previous companies" className="person-companies company-logos" />}
      {!summary && !compact && companies.length > 0 && <dl className="person-orgs">
        <div><dt>Experience</dt><dd><Logos items={companies} label="Previous companies" className="org-logos" /></dd></div>
      </dl>}
      {!summary && person.linkedin && <a className="text-link" href={person.linkedin} target="_blank" rel="noreferrer" aria-label={`LinkedIn — ${person.name}`}>LinkedIn <span aria-hidden="true">↗</span></a>}
    </article>;
  })}</div>;
}
