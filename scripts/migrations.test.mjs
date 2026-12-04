import assert from 'node:assert/strict';
import module from 'node:module';
import test from 'node:test';
import { PgDialect } from 'drizzle-orm/pg-core';

// Match Payload's CLI workaround for tsx on Node versions with registerHooks.
module.registerHooks = undefined;
const { tsImport } = await import('tsx/esm/api');
const { up } = await tsImport('../src/migrations/20261005_160132_logo_library_and_landing_copy.ts', import.meta.url);
const { migrations } = await tsImport('../src/migrations/index.ts', import.meta.url);
const { migrate } = await import('@payloadcms/drizzle');

test('deployments skip every migration already recorded in the database', async () => {
  let lookups = 0;
  const adapter = {
    name: 'postgres',
    async execute({ raw }) {
      assert.match(raw, /^SELECT to_regclass/);
      return { rows: [{ exists: 'payload_migrations' }] };
    },
    payload: {
      async find({ collection }) {
        assert.equal(collection, 'payload-migrations');
        lookups++;
        return { docs: migrations.map(({ name }) => ({ name, batch: 2 })) };
      },
    },
  };
  await migrate.call(adapter, { migrations });
  assert.equal(lookups, 1);
});

test('the logo migration converts saved relations without importing or publishing editorial content', async () => {
  const editorial = {
    about: { lead: 'Edited introduction', _status: 'draft' },
    fund: { heading: 'Edited fund heading', _status: 'draft' },
    'what-we-do': { tagline: 'Edited programme introduction', _status: 'draft' },
    'people-section': { note: 'Edited board note', _status: 'draft' },
    careers: { lead: 'Edited careers copy', firms: [], _status: 'draft' },
    programmes: [{ id: 10, title: 'Analyst Programme', audience: 'Edited audience', _status: 'draft' }],
    people: [{ id: 20, name: 'Irene Vinuesa', role: 'Edited role', studies: 'Edited studies', companies: [], featured: false, _status: 'draft' }],
    events: [{ id: 30, title: 'In conversation with Juan Flames', text: 'Edited event', date: '2027-01-02T12:00:00.000Z', _status: 'draft' }],
  };
  const before = structuredClone(editorial);
  const relations = [];
  const newGlobals = [];
  const dialect = new PgDialect();
  const db = {
    async execute(query) {
      const { sql } = dialect.sqlToQuery(query);
      if (sql.startsWith('SELECT "_parent_id"')) return { rows: [{ person: 20, name: 'Custom company' }] };
      if (sql.startsWith('SELECT "id", "occupations"')) return { rows: [] };
      if (sql.startsWith('SELECT "name", "logo_id"')) return { rows: [{ name: 'Custom company', logo: 40, url: 'https://example.org' }] };
      return { rows: [] };
    },
  };
  const payload = {
    async find({ collection }) {
      assert.equal(collection, 'organisations', 'Migration must not read and re-import the editorial roster');
      return { docs: [] };
    },
    async create({ collection, data }) {
      assert.equal(collection, 'organisations', 'Migration must not add presentation profiles, events or programmes');
      assert.deepEqual(data, { name: 'Custom company', type: 'company', logo: 40, url: 'https://example.org' });
      return { id: 50, ...data };
    },
    async updateGlobal({ slug, data }) {
      if (slug === 'careers') {
        assert.deepEqual(data, { firms: [50] }, 'Only the saved slider relations may change');
        Object.assign(editorial.careers, data);
        relations.push({ slug, data });
        return;
      }
      assert.ok(['history-section', 'events-section'].includes(slug), `Must preserve saved ${slug} content`);
      assert.deepEqual(data, { _status: 'published' });
      newGlobals.push(slug);
    },
    async update({ collection, id, data }) {
      assert.equal(collection, 'people');
      assert.equal(id, 20);
      assert.deepEqual(data, { companies: [50] }, 'Conversion must preserve name, studies, featured flag and draft status');
      Object.assign(editorial.people[0], data);
      relations.push({ collection, id, data });
    },
  };
  await up({ db, payload, req: {} });
  before.careers.firms = [50];
  before.people[0].companies = [50];
  assert.deepEqual(editorial, before);
  assert.deepEqual(relations, [
    { slug: 'careers', data: { firms: [50] } },
    { collection: 'people', id: 20, data: { companies: [50] } },
  ]);
  assert.deepEqual(newGlobals, ['history-section', 'events-section']);
});
