import type { Career } from '@/payload-types';

export default function ClubAwards({ awards }: { awards: Career['awards'] }) {
  if (!awards?.length) return null;

  return <section id="recognition" className="club-awards" aria-labelledby="club-awards-title">
    <h3 id="club-awards-title">Awards &amp; recognition</h3>
    <ul>{awards.map((award) => {
      // Preserve the CMS text, separating only its existing year and placing.
      const year = award.text.match(/,\s*(\d{4})\s*$/)?.[1];
      const label = year ? award.text.replace(/,\s*\d{4}\s*$/, '') : award.text;
      const parts = label.split(' · ');
      const hasPlacing = parts.length > 1 && /^\d+(st|nd|rd|th) place$/i.test(parts[0]);
      const name = hasPlacing ? parts.slice(1).join(' · ') : label;

      return <li key={award.id ?? award.text}>
        <span className="award-year">{year}</span>
        <h4>{name}</h4>
        {hasPlacing && <span className="award-result">{parts[0]}</span>}
      </li>;
    })}</ul>
  </section>;
}
