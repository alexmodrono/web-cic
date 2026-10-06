import { readFileSync } from 'node:fs';
import path from 'node:path';
import type { Payload, PayloadRequest } from 'payload';
import { organisationLibrary } from './logo-library';
import { presentationAbout, presentationEvents, presentationFund, presentationPeople, presentationWhatWeDo, revisedProgrammes } from './presentation-2026';

export { revisedProgrammes } from './presentation-2026';

const normaliseName = (name: string) => name.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/[^a-z0-9]/g, '');

/** The programme panel alone: its introduction, button and the three ways to join, in order.
 * Matching on current or previous titles renames earlier rows instead of duplicating them.
 */
export async function refreshProgrammes(payload: Payload, req?: Partial<PayloadRequest>) {
  const options = { req, context: { disableRevalidate: true } };
  await payload.updateGlobal({ slug: 'what-we-do', data: { ...presentationWhatWeDo, _status: 'published' }, ...options });
  const programmes = await payload.find({ collection: 'programmes', pagination: false, ...options });
  for (const [index, { previousTitles = [], ...replacement }] of revisedProgrammes.entries()) {
    const titles = [replacement.title, ...previousTitles].map((title) => title.toLowerCase());
    const existing = programmes.docs.find(({ title }) => titles.includes(title.toLowerCase()));
    const data = { ...replacement, _order: `a${index}`, _status: 'published' as const };
    if (existing) await payload.update({ collection: 'programmes', id: existing.id, data, ...options });
    else await payload.create({ collection: 'programmes', data, ...options });
  }
  // This retired row predates the required audience and selection fields, so only its status changes.
  for (const programme of programmes.docs.filter(({ title, _status }) => title === 'Events & community' && _status !== 'draft')) {
    await payload.db.updateOne({ collection: 'programmes', id: programme.id, data: { _status: 'draft' }, req });
  }
}

/** Explicit editorial import, shared by the production migration and local update command.
 * Re-running updates the same records. Older versions and unrelated custom records remain.
 */
export async function refreshContent(payload: Payload, req?: Partial<PayloadRequest>) {
  const options = { req, context: { disableRevalidate: true } };
  const source = path.resolve(process.cwd(), 'source/presentation-2026');
  const upload = async (filePath: string, alt: string) => {
    const existing = await payload.find({ collection: 'media', where: { filename: { equals: path.basename(filePath) } }, limit: 1, ...options });
    if (existing.docs[0]) return existing.docs[0].id;
    return (await payload.create({ collection: 'media', data: { alt }, filePath, ...options })).id;
  };

  await payload.updateGlobal({ slug: 'about', data: { ...presentationAbout, _status: 'published' }, ...options });
  await payload.updateGlobal({ slug: 'fund', data: { ...presentationFund, heading: 'Fund with real capital.\nIndependent thinking.', universeLabel: 'OUR SECTORS', universe: 'TMT / Industrials / Real estate / Natural resources / Consumer', _status: 'published' }, ...options });
  await payload.updateGlobal({ slug: 'people-section', data: { note: 'Meet the executive board.\nBoard roster, 2026–2027.', _status: 'published' }, ...options });

  await refreshProgrammes(payload, req);

  // The earlier site's roster supplies established links and higher-resolution portraits.
  const oldRoster: { name: string; linkedin: string; photo: string }[] = JSON.parse(readFileSync(path.resolve(process.cwd(), 'source/people/people.json'), 'utf8'));
  const people = await payload.find({ collection: 'people', pagination: false, depth: 0, ...options });
  const library = organisationLibrary(payload, req);
  const ids = async (names: string[]) => {
    const list: number[] = [];
    for (const name of names) list.push(await library.id(name));
    return list;
  };
  const currentNames = new Set(presentationPeople.flatMap((person) => [person.name, ...(person.aliases ?? [])]).map(normaliseName));
  const formerNames = new Set([...oldRoster.map(({ name }) => name), 'Eduardo De La Fuente'].map(normaliseName));
  for (const [index, person] of presentationPeople.entries()) {
    const names = [person.name, ...(person.aliases ?? [])].map(normaliseName);
    const existing = people.docs.find(({ name }) => names.includes(normaliseName(name)));
    const legacy = oldRoster.find(({ name }) => names.includes(normaliseName(name)));
    const filePath = legacy?.photo ? path.resolve(process.cwd(), 'source/people', legacy.photo) : path.join(source, 'portraits', `cic-2026-${person.portrait}.png`);
    const photo = existing?.photo ?? await upload(filePath, `Portrait of ${person.name}`);
    const data = {
      name: person.name, role: person.role ?? null, studies: person.studies,
      companies: await ids(person.companies), group: person.group, photo,
      linkedin: existing?.linkedin || legacy?.linkedin || null,
      // Preserve editor choices. New installations feature the two co-presidents.
      featured: existing?.featured ?? person.role === 'Co-President',
      // Valid fractional-order keys, matching the source roster.
      _order: `a${'0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'[index]}`,
      _status: 'published' as const,
    };
    if (existing) await payload.update({ collection: 'people', id: existing.id, data, ...options });
    else await payload.create({ collection: 'people', data, ...options });
  }
  // Retire only known members of the earlier roster, without inferring alumni status
  // or hiding other profiles subsequently added by editors.
  for (const person of people.docs) {
    const name = normaliseName(person.name);
    if (person.group !== 'alumni' && formerNames.has(name) && !currentNames.has(name)) {
      await payload.update({ collection: 'people', id: person.id, data: { _status: 'draft' }, ...options });
    }
  }

  const events = await payload.find({ collection: 'events', pagination: false, ...options });
  for (const entry of presentationEvents) {
    const existing = events.docs.find(({ title }) => title === entry.title);
    const image = (existing?.image && (typeof existing.image === 'object' ? existing.image.id : existing.image)) || await upload(path.join(source, 'events', `cic-2026-${entry.image}.webp`), entry.title);
    const data = { ...entry, image, date: entry.date ?? existing?.date ?? null, _status: 'published' as const };
    if (existing) await payload.update({ collection: 'events', id: existing.id, data, ...options });
    else await payload.create({ collection: 'events', data, ...options });
  }
  for (const event of events.docs) {
    const year = event.tag?.match(/\b(19\d{2}|20\d{2})\b/)?.[1];
    if (year && !event.year) await payload.update({ collection: 'events', id: event.id, data: { year: Number(year) }, ...options });
  }

  // Keep previously confirmed destinations and add the missing firms from slide 6.
  const careers = await payload.findGlobal({ slug: 'careers', depth: 0, ...options });
  const firms = (careers.firms ?? []).map((firm) => (typeof firm === 'object' ? firm.id : firm));
  for (const name of ['Blackstone', 'HappyRobot', 'McKinsey & Company', 'J.P. Morgan', 'Ábaco Capital', 'Silver Lake', 'Morgan Stanley', 'Evercore']) {
    const id = await library.id(name);
    if (!firms.includes(id)) firms.push(id);
  }
  await payload.updateGlobal({ slug: 'careers', data: {
    lead: 'Former CIC members support today’s students through mentoring and a lasting professional network, with paths into investment banking, private equity, asset management, consulting and entrepreneurship.',
    body: 'Explore alumni profiles and the firms featured in our 2026–27 presentation.',
    firms, _status: 'published',
  }, ...options });
}
