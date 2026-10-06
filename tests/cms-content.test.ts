import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { getPayload } from 'payload';
import sharp from 'sharp';
import { upcomingEvents } from '../src/app/(site)/event-dates';
import { groupMembers } from '../src/app/(site)/member-content';
import { convertLegacyLogos } from '../src/payload/logo-library';
import type { Organisation } from '../src/payload-types';

const names = (list?: (number | Organisation)[] | null) => (list ?? []).map((item) => (typeof item === 'object' ? item.name : item));

test('Payload manages event dates, links, the logo library, member organisations and featured placement', { timeout: 60000 }, async () => {
  const directory = await mkdtemp(path.join(os.tmpdir(), 'cic-cms-test-'));
  process.env.DATABASE_URL = `file:${path.join(directory, 'data.db')}`;
  process.env.PAYLOAD_SECRET = 'isolated-content-test-secret-at-least-32-characters';
  process.env.BLOB_READ_WRITE_TOKEN = '';
  const { default: configPromise } = await import('../src/payload.config');
  const config = await configPromise;
  const mediaConfig = config.collections.find((collection) => collection.slug === 'media')!;
  if (typeof mediaConfig.upload === 'object') mediaConfig.upload.staticDir = path.join(directory, 'media');
  const payload = await getPayload({ config });
  const context = { disableRevalidate: true };

  try {
    const buffer = await sharp({ create: { width: 20, height: 20, channels: 3, background: '#002147' } }).png().toBuffer();
    const media = await payload.create({ collection: 'media', data: { alt: 'Test event picture' }, file: { data: buffer, mimetype: 'image/png', name: 'event.png', size: buffer.length }, context });
    const eventData = { title: 'Test event', text: 'A brief description.', date: '2026-10-01T12:00:00Z', image: media.id, linkedin: 'https://www.linkedin.com/events/test-event-123/' };
    const event = await payload.create({ collection: 'events', data: { ...eventData, _status: 'published' }, context });
    assert.equal(event.linkedin, eventData.linkedin);
    assert.equal(event.tag ?? null, null);
    assert.equal(upcomingEvents([event], '2026-09-29').length, 1);
    const past = await payload.update({ collection: 'events', id: event.id, data: { date: '2026-09-28T12:00:00Z' }, context });
    assert.equal(upcomingEvents([past], '2026-09-29').length, 0);
    await assert.rejects(payload.create({ collection: 'events', data: eventData, overrideAccess: false, context }));
    await assert.rejects(payload.create({ collection: 'events', data: { ...eventData, linkedin: 'javascript:alert(1)' }, context }));
    await payload.create({ collection: 'events', data: { ...eventData, title: 'Unpublished event', _status: 'draft' }, context });
    const publicEvents = await payload.find({ collection: 'events', overrideAccess: false });
    assert.deepEqual(publicEvents.docs.map(({ id }) => id), [event.id]);

    // Profiles choose their companies from one library.
    const first = await payload.create({ collection: 'organisations', data: { name: 'First Company', type: 'company', logo: media.id }, context });
    const second = await payload.create({ collection: 'organisations', data: { name: 'Second Company', type: 'company' }, context });
    const university = await payload.create({ collection: 'organisations', data: { name: 'Test University', type: 'university' }, context });
    await assert.rejects(payload.create({ collection: 'organisations', data: { name: 'First Company', type: 'company' }, context }));
    const member = await payload.create({ collection: 'people', data: { name: 'Featured Member', role: 'Co-President', studies: 'Business Administration', companies: [first.id, second.id], linkedin: 'https://www.linkedin.com/in/test-member/', featured: true, group: 'board', _status: 'published' }, context });
    assert.deepEqual(names(member.companies), ['First Company', 'Second Company']);
    // Universities in the library (for the alumni slider) are not offered as companies.
    await assert.rejects(payload.update({ collection: 'people', id: member.id, data: { companies: [university.id] }, context }));
    assert.equal(groupMembers([member]).featured.length, 1);
    assert.equal(groupMembers([member]).board.length, 0);
    const ordinary = await payload.update({ collection: 'people', id: member.id, data: { featured: false }, context });
    assert.equal(groupMembers([ordinary]).board.length, 1);
    assert.deepEqual(names(ordinary.companies), ['First Company', 'Second Company']);
    const alumni = await payload.update({ collection: 'people', id: member.id, data: { featured: true, group: 'alumni' }, context });
    assert.equal(groupMembers([alumni]).featured.length, 0);
    assert.equal(groupMembers([alumni]).board.length, 0);
    assert.equal(groupMembers([alumni]).featuredAlumni.length, 1);
    assert.equal(groupMembers([alumni]).alumni.length, 0);
    const unfeaturedAlumni = await payload.update({ collection: 'people', id: alumni.id, data: { featured: false }, context });
    assert.equal(groupMembers([unfeaturedAlumni]).featuredAlumni.length, 0);
    assert.equal(groupMembers([unfeaturedAlumni]).alumni.length, 1);

    // Editors can create alumni directly; publishing makes their showcase visible.
    const editor = { id: 1, collection: 'users' as const, name: 'Test editor', email: 'editor@example.com', role: 'editor' as const, createdAt: '', updatedAt: '' };
    const newAlumni = await payload.create({ collection: 'people', data: { name: 'New Alumni Profile', group: 'alumni', studies: 'Business Administration ’25', companies: [second.id], linkedin: 'https://www.linkedin.com/in/test-alumni/', featured: true, _status: 'draft' }, overrideAccess: false, user: editor, context });
    const beforePublishing = await payload.find({ collection: 'people', overrideAccess: false });
    assert.equal(beforePublishing.docs.some(({ id }) => id === newAlumni.id), false);
    await payload.update({ collection: 'people', id: newAlumni.id, data: { _status: 'published' }, overrideAccess: false, user: editor, context });
    const afterPublishing = await payload.find({ collection: 'people', overrideAccess: false });
    const groups = groupMembers(afterPublishing.docs);
    assert.deepEqual(groups.featuredAlumni.map(({ id }) => id), [newAlumni.id]);
    assert.deepEqual(groups.alumni.map(({ id }) => id), [alumni.id]);
    assert.equal(new Set(Object.values(groups).flat().map(({ id }) => id)).size, afterPublishing.totalDocs);

    // Earlier company rows, legacy text and slider rows convert into library entries without duplicates.
    const legacy = await payload.create({ collection: 'people', data: { name: 'Existing Member', group: 'board', _status: 'published' }, context });
    await convertLegacyLogos(payload, {
      people: [{ id: legacy.id, companies: [], occupations: 'First Company, Second Company\nThird Company' }],
      firms: [{ name: 'Second company', logo: media.id, url: 'https://example.com' }, { name: 'Slider Firm', logo: media.id, url: null }],
    });
    const converted = await payload.findByID({ collection: 'people', id: legacy.id });
    assert.deepEqual(names(converted.companies), ['First Company', 'Second Company', 'Third Company']);
    assert.equal(converted._status, 'published');
    const library = await payload.find({ collection: 'organisations', pagination: false, depth: 0 });
    assert.deepEqual(library.docs.map(({ name }) => name).sort(), ['First Company', 'Second Company', 'Slider Firm', 'Test University', 'Third Company']);
    assert.deepEqual(names((await payload.findGlobal({ slug: 'careers' })).firms), ['Second Company', 'Slider Firm']);
    // Removing an entry from the library removes it from every profile.
    await payload.delete({ collection: 'organisations', id: second.id, context });
    assert.deepEqual(names((await payload.findByID({ collection: 'people', id: legacy.id })).companies), ['First Company', 'Third Company']);
    await payload.create({ collection: 'people', data: { name: 'Draft Member', group: 'board', featured: true, _status: 'draft' }, context });
    const publicMembers = await payload.find({ collection: 'people', overrideAccess: false });
    assert.equal(publicMembers.docs.some(({ name }) => name === 'Draft Member'), false);
    if (process.env.CIC_PREVIEW_FIXTURE === '1') {
      await payload.update({ collection: 'people', id: member.id, data: { featured: true, group: 'board' }, context });
      await payload.update({ collection: 'events', id: event.id, data: { date: '2099-10-01T12:00:00Z' }, context });
    }
  } finally {
    await payload.destroy();
    if (process.env.CIC_PREVIEW_FIXTURE === '1') console.log(`Preview database: ${directory}`);
    else await rm(directory, { recursive: true, force: true });
  }
});
