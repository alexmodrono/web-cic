import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildConfig } from 'payload';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { sqliteAdapter } from '@payloadcms/db-sqlite';
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob';
import { Users } from './payload/collections/Users';
import { Media } from './payload/collections/Media';
import { Programmes } from './payload/collections/Programmes';
import { Events } from './payload/collections/Events';
import { People } from './payload/collections/People';
import { Organisations } from './payload/collections/Organisations';
import { Hero } from './payload/globals/Hero';
import { About } from './payload/globals/About';
import { WhatWeDo } from './payload/globals/WhatWeDo';
import { Fund } from './payload/globals/Fund';
import { Beyond } from './payload/globals/Beyond';
import { Careers } from './payload/globals/Careers';
import { HistorySection } from './payload/globals/HistorySection';
import { EventsSection } from './payload/globals/EventsSection';
import { PeopleSection } from './payload/globals/PeopleSection';
import { Contact } from './payload/globals/Contact';
import { Settings } from './payload/globals/Settings';
import { Legal } from './payload/globals/Legal';

const dirname = path.dirname(fileURLToPath(import.meta.url));
const siteUrl = (process.env.SITE_URL ?? '').replace(/\/$/, '');
const databaseUrl = process.env.DATABASE_URL ?? 'file:./payload/data.db';

// Postgres in production (Neon, Supabase, Vercel Postgres); a local SQLite file for development.
const db = databaseUrl.startsWith('postgres')
  ? postgresAdapter({ pool: { connectionString: databaseUrl }, push: false, migrationDir: path.resolve(dirname, 'migrations') })
  : sqliteAdapter({ client: { url: databaseUrl } });

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: { titleSuffix: ' · Comillas Investment Club', icons: [{ rel: 'icon', url: '/favicon.ico' }] },
    // The club crest replaces Payload's own logo on the sign-in page and in the navigation.
    components: { graphics: { Logo: '/payload/admin/Logo#Logo', Icon: '/payload/admin/Logo#Icon' } },
    importMap: { baseDir: path.resolve(dirname) },
  },
  collections: [Programmes, Events, People, Organisations, Media, Users],
  globals: [Hero, About, WhatWeDo, Fund, HistorySection, EventsSection, PeopleSection, Careers, Contact, Settings, Legal, Beyond],
  db,
  graphQL: { disable: true },
  // On HTTPS the public origin enables Payload's CSRF allowlist for cookie auth. Over plain HTTP that
  // allowlist cannot work: browsers omit the Sec-Fetch-Site header on insecure origins, so every request
  // after login would be treated as unauthenticated. Leave it unset until the site has a TLS domain.
  ...(siteUrl.startsWith('https://') ? { serverURL: siteUrl, cors: [siteUrl], csrf: [siteUrl] } : {}),
  secret: process.env.PAYLOAD_SECRET ?? '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  // Uploaded images go to Vercel Blob when a token is configured; otherwise to public/media on disk.
  plugins: process.env.BLOB_READ_WRITE_TOKEN
    ? [vercelBlobStorage({ collections: { media: true }, token: process.env.BLOB_READ_WRITE_TOKEN })]
    : [],
});
