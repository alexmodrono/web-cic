// Seeds Payload with the landing page copy and images that used to live in code.
// Run once with: npm run seed   (safe to re-run: it skips anything that already exists)
import path from 'node:path';
import { getPayload } from 'payload';
import config from './payload.config';
import { revisedProgrammes, refreshContent } from './payload/content-refresh';
import { knownOrganisations, organisationLibrary } from './payload/logo-library';

const payload = await getPayload({ config });
const context = { disableRevalidate: true };
const image = (file: string) => path.resolve(process.cwd(), 'public/images', file);

const upload = async (filePath: string, alt: string) => {
  const existing = await payload.find({ collection: 'media', where: { alt: { equals: alt } }, limit: 1 });
  if (existing.docs[0]) return existing.docs[0].id;
  const doc = await payload.create({ collection: 'media', data: { alt }, filePath, context });
  return doc.id;
};


const events = [
  ['private-equity.webp', 'PRIVATE EQUITY / APRIL 2025', 'Inside the Spanish private equity market', 'A round table with professionals from Blackstone, CVC, EQT and KKR, in partnership with SS&C Intralinks. Conversations on deal structuring, financing and the investment landscape.'],
  ['guindos.webp', 'ECONOMIC OUTLOOK / FROM THE ARCHIVE', 'In conversation with Luis de Guindos', 'An exchange on inflation, financial stability and the future of the euro with the then Vice-President of the European Central Bank, moderated by Jorge Martín Poza.'],
  ['finance-evening.webp', 'COMMUNITY / FROM THE ARCHIVE', 'Finance Evening, Madrid', 'More than 100 students and professionals came together for panels and networking across investment banking, private equity and entrepreneurship, alongside other university communities.'],
];


const needsCommunityContent = (await payload.count({ collection: 'people' })).totalDocs === 0;

if ((await payload.count({ collection: 'programmes' })).totalDocs === 0) {
  for (const { title, audience, description, selection } of revisedProgrammes) {
    await payload.create({ collection: 'programmes', data: { title, audience, description, selection, _status: 'published' }, context });
  }
  console.log('programmes seeded');
}

if ((await payload.count({ collection: 'events' })).totalDocs === 0) {
  for (const [file, tag, title, text] of events) {
    const imageId = await upload(image(file), title);
    await payload.create({ collection: 'events', data: { title, tag, text, year: tag.includes('2025') ? 2025 : undefined, image: imageId, _status: 'published' }, context });
  }
  console.log('events seeded');
}

const careers = await payload.findGlobal({ slug: 'careers', depth: 0 });
if (!careers.firms?.length) {
  // The slider starts with the repository's first twelve logos, in their original order.
  const library = organisationLibrary(payload);
  const firms = [];
  for (const { name } of knownOrganisations.slice(0, 12)) firms.push(await library.id(name));
  await payload.updateGlobal({ slug: 'careers', data: { firms, _status: 'published' }, context });
  console.log('firm logos seeded');
}

// Globals carry their copy as field defaults; publishing once makes those defaults live.
for (const slug of ['hero', 'about', 'what-we-do', 'fund', 'history-section', 'events-section', 'beyond', 'careers', 'people-section', 'contact'] as const) {
  const current = await payload.findGlobal({ slug, depth: 0 });
  if (current?._status !== 'published') {
    await payload.updateGlobal({ slug, data: { _status: 'published', ...(slug === 'people-section' ? { note: ('note' in current ? current.note : '').replace('Meet the presidency.', 'Meet the executive board.') } : {}) }, context });
    console.log(`${slug} published`);
  }
}
await payload.updateGlobal({ slug: 'settings', data: {}, context });
if (needsCommunityContent) {
  await refreshContent(payload);
  console.log('2026–27 presentation imported');
}
console.log('seed complete');
process.exit(0);
