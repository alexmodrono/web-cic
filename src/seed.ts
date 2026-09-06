// Seeds Payload with the landing page copy and images that used to live in code.
// Run once with: npm run seed   (safe to re-run: it skips anything that already exists)
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { getPayload } from 'payload';
import config from './payload.config';

const payload = await getPayload({ config });
const context = { disableRevalidate: true };
const image = (file: string) => path.resolve(process.cwd(), 'public/images', file);
const logo = (file: string) => path.resolve(process.cwd(), 'source/logos', file);

const upload = async (filePath: string, alt: string) => {
  const existing = await payload.find({ collection: 'media', where: { alt: { equals: alt } }, limit: 1 });
  if (existing.docs[0]) return existing.docs[0].id;
  const doc = await payload.create({ collection: 'media', data: { alt }, filePath, context });
  return doc.id;
};

const programmes = [
  ['Analyst programme', 'Build your foundations.', 'Start with accounting and financial analysis, then learn discounted cash flow and comparable company valuation. Develop and present your own investment thesis.', 'Accounting · Valuation · Stock pitches'],
  ['Associate programme', 'Take your analysis further.', 'Explore portfolio management, leveraged buyouts and merger models. Develop a sector specialism and examine the decisions behind a private equity transaction.', 'Portfolio management · M&A · Sector research'],
  ['Mentoring programme', 'Learn from those who went before.', 'Connect with Comillas alumni working in finance. Gain perspective on career paths, prepare for interviews and learn from their experience.', 'Alumni connections · Interview preparation'],
  ['Events & community', 'Be part of the conversation.', 'Meet the people shaping finance through our Investment Banking Saga, Private Equity Round Table, conferences and conversations with industry professionals.', 'IB Saga · PE Round Table · Networking'],
];

const events = [
  ['private-equity.webp', 'PRIVATE EQUITY / APRIL 2025', 'Inside the Spanish private equity market', 'A round table with professionals from Blackstone, CVC, EQT and KKR, in partnership with SS&C Intralinks. Conversations on deal structuring, financing and the investment landscape.'],
  ['guindos.webp', 'ECONOMIC OUTLOOK / FROM THE ARCHIVE', 'In conversation with Luis de Guindos', 'An exchange on inflation, financial stability and the future of the euro with the then Vice-President of the European Central Bank, moderated by Jorge Martín Poza.'],
  ['finance-evening.webp', 'COMMUNITY / FROM THE ARCHIVE', 'Finance Evening, Madrid', 'More than 100 students and professionals came together for panels and networking across investment banking, private equity and entrepreneurship, alongside other university communities.'],
];

// Alumni destinations for the logo slider: [file in source/logos, name, website]
const firms = [
  ['jpmorgan.svg', 'J.P. Morgan', 'https://www.jpmorgan.com'],
  ['blackrock.svg', 'BlackRock', 'https://www.blackrock.com'],
  ['blackstone.svg', 'Blackstone', 'https://www.blackstone.com'],
  ['goldman-sachs.svg', 'Goldman Sachs', 'https://www.goldmansachs.com'],
  ['acciona.svg', 'Acciona', 'https://www.acciona.com'],
  ['mckinsey.svg', 'McKinsey & Company', 'https://www.mckinsey.com'],
  ['happyrobot.svg', 'HappyRobot', 'https://www.happyrobot.ai'],
  ['silver-lake.svg', 'Silver Lake', 'https://www.silverlake.com'],
  ['bbva.svg', 'BBVA', 'https://www.bbva.com'],
  ['santander.svg', 'Santander', 'https://www.santander.com'],
  ['harvard.svg', 'Harvard University', 'https://www.harvard.edu'],
  ['mit.svg', 'MIT', 'https://www.mit.edu'],
];

// Board roster scraped from the previous club website; see source/people/people.json.
type Member = { name: string; role: string; group: 'presidency' | 'board'; studies: string; occupations: string; linkedin: string; photo: string };
const roster: Member[] = JSON.parse(readFileSync(path.resolve(process.cwd(), 'source/people/people.json'), 'utf8'));
const portrait = (file: string) => path.resolve(process.cwd(), 'source/people', file);

if ((await payload.count({ collection: 'programmes' })).totalDocs === 0) {
  for (const [title, summary, description, tags] of programmes) {
    await payload.create({ collection: 'programmes', data: { title, summary, description, tags, _status: 'published' }, context });
  }
  console.log('programmes seeded');
}

if ((await payload.count({ collection: 'events' })).totalDocs === 0) {
  for (const [file, tag, title, text] of events) {
    const imageId = await upload(image(file), title);
    await payload.create({ collection: 'events', data: { title, tag, text, image: imageId, _status: 'published' }, context });
  }
  console.log('events seeded');
}

if ((await payload.count({ collection: 'people' })).totalDocs === 0) {
  for (const m of roster) {
    const photo = m.photo ? await upload(portrait(m.photo), `Portrait of ${m.name}`) : undefined;
    await payload.create({ collection: 'people', data: { name: m.name, role: m.role, group: m.group, photo, studies: m.studies || undefined, occupations: m.occupations || undefined, linkedin: m.linkedin || undefined, _status: 'published' }, context });
  }
  console.log('people seeded');
}

const careers = await payload.findGlobal({ slug: 'careers', depth: 0 });
if (!careers.firms?.length) {
  const rows = [];
  for (const [file, name, url] of firms) rows.push({ name, url, logo: await upload(logo(file), `${name} logo`) });
  await payload.updateGlobal({ slug: 'careers', data: { firms: rows, _status: 'published' }, context });
  console.log('firm logos seeded');
}

// Globals carry their copy as field defaults; publishing once makes those defaults live.
for (const slug of ['hero', 'about', 'what-we-do', 'fund', 'beyond', 'careers', 'people-section', 'contact'] as const) {
  const current = await payload.findGlobal({ slug, depth: 0 });
  if (current?._status !== 'published') {
    await payload.updateGlobal({ slug, data: { _status: 'published' }, context });
    console.log(`${slug} published`);
  }
}
await payload.updateGlobal({ slug: 'settings', data: {}, context });
console.log('seed complete');
process.exit(0);
