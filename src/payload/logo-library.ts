import path from 'node:path';
import type { Payload, PayloadRequest } from 'payload';

type Kind = 'company' | 'university';
type Known = { name: string; type: Kind; file: string; url?: string };

/** Logos kept in the repository. The first twelve are the alumni slider's original order. */
export const knownOrganisations: Known[] = [
  { name: 'J.P. Morgan', type: 'company', file: 'source/logos/jpmorgan.svg', url: 'https://www.jpmorgan.com' },
  { name: 'BlackRock', type: 'company', file: 'source/logos/blackrock.svg', url: 'https://www.blackrock.com' },
  { name: 'Blackstone', type: 'company', file: 'source/logos/blackstone.svg', url: 'https://www.blackstone.com' },
  { name: 'Goldman Sachs', type: 'company', file: 'source/logos/goldman-sachs.svg', url: 'https://www.goldmansachs.com' },
  { name: 'Acciona', type: 'company', file: 'source/logos/acciona.svg', url: 'https://www.acciona.com' },
  { name: 'McKinsey & Company', type: 'company', file: 'source/logos/mckinsey.svg', url: 'https://www.mckinsey.com' },
  { name: 'HappyRobot', type: 'company', file: 'source/logos/happyrobot.svg', url: 'https://www.happyrobot.ai' },
  { name: 'Silver Lake', type: 'company', file: 'source/logos/silver-lake.svg', url: 'https://www.silverlake.com' },
  { name: 'BBVA', type: 'company', file: 'source/logos/bbva.svg', url: 'https://www.bbva.com' },
  { name: 'Santander', type: 'company', file: 'source/logos/santander.svg', url: 'https://www.santander.com' },
  { name: 'Harvard University', type: 'university', file: 'source/logos/harvard.svg', url: 'https://www.harvard.edu' },
  { name: 'MIT', type: 'university', file: 'source/logos/mit.svg', url: 'https://www.mit.edu' },
  // Destinations from slide 6 of the 2026–27 presentation.
  { name: 'Ábaco Capital', type: 'company', file: 'source/presentation-2026/logos/abaco-capital.png' },
  { name: 'Morgan Stanley', type: 'company', file: 'source/presentation-2026/logos/morgan-stanley.png' },
  { name: 'Evercore', type: 'company', file: 'source/presentation-2026/logos/evercore.png' },
];

export const organisationKey = (name: string) => name.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/[^a-z0-9]/g, '');

/** Finds library entries by name, creating missing ones with the repository's logo where there is one. */
export function organisationLibrary(payload: Payload, req?: Partial<PayloadRequest>) {
  const options = { req, context: { disableRevalidate: true } };
  let cache: Promise<Map<string, number>> | null = null;
  const entries = () => cache ??= payload.find({ collection: 'organisations', pagination: false, depth: 0, ...options })
    .then(({ docs }) => new Map(docs.map((doc) => [organisationKey(doc.name), doc.id])));

  const upload = async (file: string, alt: string) => {
    const filePath = path.resolve(process.cwd(), file);
    const existing = await payload.find({ collection: 'media', where: { filename: { equals: path.basename(filePath) } }, limit: 1, depth: 0, ...options });
    if (existing.docs[0]) return existing.docs[0].id;
    return (await payload.create({ collection: 'media', data: { alt }, filePath, ...options })).id;
  };

  return {
    /** The entry's id. `type` and `fallback` apply only when the entry is created. */
    async id(name: string, type: Kind = 'company', fallback: { logo?: number | null; url?: string | null } = {}) {
      const map = await entries();
      const key = organisationKey(name);
      const found = map.get(key);
      if (found) return found;
      const known = knownOrganisations.find((entry) => organisationKey(entry.name) === key);
      const logo = fallback.logo ?? (known ? await upload(known.file, `${known.name} logo`) : null);
      const doc = await payload.create({ collection: 'organisations', data: { name: name.trim(), type: known?.type ?? type, logo, url: fallback.url ?? known?.url ?? null }, ...options });
      map.set(key, doc.id);
      return doc.id;
    },
  };
}

export type LegacyLogos = {
  people: { id: number; companies: string[]; occupations?: string | null }[];
  firms: { name: string; logo: number | null; url: string | null }[];
};

/** Turns the earlier free-text company rows, legacy occupation text and slider rows into library entries. */
export async function convertLegacyLogos(payload: Payload, legacy: LegacyLogos, req?: Partial<PayloadRequest>) {
  const options = { req, context: { disableRevalidate: true } };
  const library = organisationLibrary(payload, req);
  // Slider rows first, so their uploaded logos and links seed the library.
  const firms: number[] = [];
  for (const firm of legacy.firms) firms.push(await library.id(firm.name, 'company', firm));
  if (firms.length) await payload.updateGlobal({ slug: 'careers', data: { firms }, ...options });

  for (const person of legacy.people) {
    const names = person.companies.length ? person.companies : (person.occupations ?? '').split(/[,\n]+/).map((name) => name.trim()).filter(Boolean);
    if (!names.length) continue;
    const companies: number[] = [];
    for (const name of names) companies.push(await library.id(name));
    // A normal update keeps the profile's status and records a version, so the admin form shows the companies too.
    await payload.update({ collection: 'people', id: person.id, data: { companies: [...new Set(companies)] }, ...options });
  }
}
