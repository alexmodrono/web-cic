import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { getPayload } from 'payload';
import { refreshContent } from '../src/payload/content-refresh';
import { membershipHistory, presentationPeople, revisedProgrammes } from '../src/payload/presentation-2026';
import { upcomingEvents } from '../src/app/(site)/event-dates';

test('presentation import publishes source data, preserves editor assets and reruns without duplicates', { timeout: 60000 }, async () => {
  const directory = await mkdtemp(path.join(os.tmpdir(), 'cic-presentation-test-'));
  process.env.DATABASE_URL = `file:${path.join(directory, 'data.db')}`;
  process.env.PAYLOAD_SECRET = 'isolated-presentation-test-secret-at-least-32-characters';
  process.env.BLOB_READ_WRITE_TOKEN = '';
  const { default: configPromise } = await import('../src/payload.config');
  const config = await configPromise;
  const mediaConfig = config.collections.find(({ slug }) => slug === 'media')!;
  if (typeof mediaConfig.upload === 'object') mediaConfig.upload.staticDir = path.join(directory, 'media');
  const payload = await getPayload({ config });
  const context = { disableRevalidate: true };
  try {
    const oldPhoto = await payload.create({ collection: 'media', filePath: path.resolve('source/people/irene-vinuesa.webp'), data: { alt: 'Existing Irene portrait' }, context });
    const irene = await payload.create({ collection: 'people', data: { name: 'Irene Vinuesa', group: 'board', featured: true, photo: oldPhoto.id, linkedin: 'https://www.linkedin.com/in/editor-confirmed-profile/', _status: 'published' }, context });
    const former = await payload.create({ collection: 'people', data: { name: 'Claudia Montero Meléndez', group: 'board', _status: 'published' }, context });
    const custom = await payload.create({ collection: 'people', data: { name: 'Editor-added member', group: 'board', _status: 'published' }, context });
    const legacyRow = { audience: 'Earlier row', description: 'Earlier row', selection: 'Earlier row', _status: 'published' as const };
    const mentoring = await payload.create({ collection: 'programmes', data: { title: 'Mentoring Programme', ...legacyRow }, context });
    const community = await payload.create({ collection: 'programmes', data: { title: 'Events & community', ...legacyRow }, context });

    await refreshContent(payload);
    const about = await payload.findGlobal({ slug: 'about' });
    assert.deepEqual(about.membershipHistory?.map(({ period, members }) => ({ period, members })), membershipHistory);
    assert.equal(about.stats?.[0].value, '1,417');
    assert.match(about.body, /2019.*15.*1,417.*September 2026/);
    const people = await payload.find({ collection: 'people', pagination: false, depth: 0, overrideAccess: false, sort: '_order' });
    const sourceNames = new Set(presentationPeople.map(({ name }) => name));
    const imported = people.docs.filter(({ name }) => sourceNames.has(name));
    assert.equal(imported.filter(({ group }) => group !== 'alumni').length, 13);
    assert.equal(imported.filter(({ group }) => group === 'alumni').length, 8);
    assert.ok(imported.every(({ photo }) => typeof photo === 'number'));
    const updatedIrene = imported.find(({ id }) => id === irene.id)!;
    assert.equal(updatedIrene.photo, oldPhoto.id);
    assert.equal(updatedIrene.linkedin, irene.linkedin);
    assert.equal(updatedIrene.featured, true);
    assert.equal(updatedIrene.role, 'Co-President');
    const ireneWithLogos = await payload.findByID({ collection: 'people', id: irene.id, depth: 1 });
    assert.deepEqual(ireneWithLogos.companies?.map((item) => (typeof item === 'object' ? item.name : item)), ['Evercore', 'Goldman Sachs']);
    // Exchange universities stay in the studies line, as the deck writes them.
    assert.equal(updatedIrene.studies, 'BBA & Business Analytics ’27 · Wharton / SMU');
    const evercore = (await payload.find({ collection: 'organisations', where: { name: { equals: 'Evercore' } } })).docs[0];
    assert.equal(typeof evercore.logo, 'object');
    assert.equal(imported.find(({ name }) => name === 'Salma El Hammoud')?.role, 'Senior Board Member');
    assert.equal((await payload.findByID({ collection: 'people', id: former.id }))._status, 'draft');
    assert.ok(people.docs.some(({ id }) => id === custom.id));

    // Membership renames the earlier mentoring row and leads; the retired row leaves the site.
    const programmes = await payload.find({ collection: 'programmes', pagination: false, overrideAccess: false, sort: '_order' });
    assert.deepEqual(programmes.docs.map(({ title }) => title), revisedProgrammes.map(({ title }) => title));
    assert.equal(programmes.docs[0].id, mentoring.id);
    assert.equal(programmes.docs[1].selection, 'Motivation questions\nShort finance pitch\nInterviews');
    assert.equal((await payload.findByID({ collection: 'programmes', id: community.id }))._status, 'draft');
    assert.equal((await payload.findGlobal({ slug: 'what-we-do' })).enquireLabel, 'Become a member');

    const events = await payload.find({ collection: 'events', pagination: false, overrideAccess: false });
    assert.equal(events.totalDocs, 3);
    assert.equal(upcomingEvents(events.docs, '2026-09-29').length, 0);
    assert.equal(events.docs.find(({ title }) => title.includes('Juan Flames'))?.date, '2026-09-28T12:00:00.000Z');
    const mckinsey = events.docs.find(({ title }) => title.includes('McKinsey'))!;
    assert.equal(mckinsey.date, null);
    const mediaCount = (await payload.count({ collection: 'media' })).totalDocs;
    const organisationCount = (await payload.count({ collection: 'organisations' })).totalDocs;
    // A later confirmed date and featured choice must survive a repeated import.
    await payload.update({ collection: 'events', id: mckinsey.id, data: { date: '2026-10-15T12:00:00Z', linkedin: 'https://www.linkedin.com/events/confirmed-123/' }, context });
    await payload.update({ collection: 'people', id: irene.id, data: { featured: false }, context });
    await refreshContent(payload);
    const rerun = await payload.find({ collection: 'people', pagination: false, overrideAccess: false });
    assert.equal(rerun.totalDocs, people.totalDocs);
    assert.equal(rerun.docs.find(({ id }) => id === irene.id)?.featured, false);
    assert.equal((await payload.count({ collection: 'events' })).totalDocs, events.totalDocs);
    assert.equal((await payload.count({ collection: 'programmes' })).totalDocs, programmes.totalDocs + 1);
    assert.equal((await payload.count({ collection: 'media' })).totalDocs, mediaCount);
    assert.equal((await payload.count({ collection: 'organisations' })).totalDocs, organisationCount);
    const confirmed = await payload.findByID({ collection: 'events', id: mckinsey.id });
    assert.equal(confirmed.date, '2026-10-15T12:00:00.000Z');
    assert.equal(confirmed.linkedin, 'https://www.linkedin.com/events/confirmed-123/');
  } finally {
    await payload.destroy();
    await rm(directory, { recursive: true, force: true });
  }
});
