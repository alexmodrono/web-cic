import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'
import { convertLegacyLogos } from '../payload/logo-library';

type Rows<T> = { rows: T[] };

// Data steps use Payload's Local API, which writes every current field. They run here, after the last
// schema change, so a fresh database never meets a field whose column a later migration adds.

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  // Company names, legacy occupation text and slider rows become library entries. Read them before the
  // tables that hold them are dropped.
  const companies = await db.execute(sql`SELECT "_parent_id" AS "person", "name" FROM "people_companies" ORDER BY "_parent_id", "_order"`) as Rows<{ person: number; name: string }>;
  const occupations = await db.execute(sql`SELECT "id", "occupations" FROM "people" WHERE "occupations" IS NOT NULL AND "occupations" <> ''`) as Rows<{ id: number; occupations: string }>;
  const firms = await db.execute(sql`SELECT "name", "logo_id" AS "logo", "url" FROM "careers_firms" ORDER BY "_order"`) as Rows<{ name: string; logo: number | null; url: string | null }>;
  const people = new Map<number, { id: number; companies: string[]; occupations?: string | null }>();
  for (const { person, name } of companies.rows) {
    const entry = people.get(person) ?? { id: person, companies: [] };
    entry.companies.push(name);
    people.set(person, entry);
  }
  for (const { id, occupations: text } of occupations.rows) people.set(id, { ...(people.get(id) ?? { id, companies: [] }), occupations: text });

  await db.execute(sql`
   CREATE TYPE "public"."enum_organisations_type" AS ENUM('company', 'university');
  CREATE TYPE "public"."enum_history_section_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__history_section_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_events_section_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__events_section_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "people_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"organisations_id" integer
  );
  
  CREATE TABLE "_people_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"organisations_id" integer
  );
  
  CREATE TABLE "organisations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"type" "enum_organisations_type" DEFAULT 'company' NOT NULL,
  	"logo_id" integer,
  	"url" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "history_section" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"kicker" varchar DEFAULT 'OUR HISTORY / SINCE 2019',
  	"heading" varchar DEFAULT 'It started with',
  	"accent" varchar DEFAULT '15 students.',
  	"text" varchar DEFAULT 'A university’s first finance society. Stock pitch podiums. A fund investing real capital. Get to know the club behind the numbers.',
  	"link_label" varchar DEFAULT 'Read our story',
  	"chart_label" varchar DEFAULT 'MEMBERSHIP THROUGH THE YEARS',
  	"awards_label" varchar DEFAULT 'Awards & recognition',
  	"_status" "enum_history_section_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_history_section_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_kicker" varchar DEFAULT 'OUR HISTORY / SINCE 2019',
  	"version_heading" varchar DEFAULT 'It started with',
  	"version_accent" varchar DEFAULT '15 students.',
  	"version_text" varchar DEFAULT 'A university’s first finance society. Stock pitch podiums. A fund investing real capital. Get to know the club behind the numbers.',
  	"version_link_label" varchar DEFAULT 'Read our story',
  	"version_chart_label" varchar DEFAULT 'MEMBERSHIP THROUGH THE YEARS',
  	"version_awards_label" varchar DEFAULT 'Awards & recognition',
  	"version__status" "enum__history_section_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "events_section" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Upcoming events.',
  	"accent" varchar DEFAULT 'See what’s next.',
  	"link_label" varchar DEFAULT 'View all events',
  	"empty_title" varchar DEFAULT 'More conversations to come.',
  	"empty_text" varchar DEFAULT 'New dates will be announced here soon. Explore our past events in the meantime.',
  	"_status" "enum_events_section_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_events_section_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_heading" varchar DEFAULT 'Upcoming events.',
  	"version_accent" varchar DEFAULT 'See what’s next.',
  	"version_link_label" varchar DEFAULT 'View all events',
  	"version_empty_title" varchar DEFAULT 'More conversations to come.',
  	"version_empty_text" varchar DEFAULT 'New dates will be announced here soon. Explore our past events in the meantime.',
  	"version__status" "enum__events_section_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "careers_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"organisations_id" integer
  );
  
  CREATE TABLE "_careers_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"organisations_id" integer
  );
  
  ALTER TABLE "people_companies" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_people_v_version_companies" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "careers_firms" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_careers_v_version_firms" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "people_companies" CASCADE;
  DROP TABLE "_people_v_version_companies" CASCADE;
  DROP TABLE "careers_firms" CASCADE;
  DROP TABLE "_careers_v_version_firms" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "organisations_id" integer;
  ALTER TABLE "what_we_do" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "what_we_do" ADD COLUMN "steps_label" varchar DEFAULT 'How to join';
  ALTER TABLE "what_we_do" ADD COLUMN "fund_link_label" varchar DEFAULT 'How the fund works';
  ALTER TABLE "_what_we_do_v" ADD COLUMN "version_eyebrow" varchar;
  ALTER TABLE "_what_we_do_v" ADD COLUMN "version_steps_label" varchar DEFAULT 'How to join';
  ALTER TABLE "_what_we_do_v" ADD COLUMN "version_fund_link_label" varchar DEFAULT 'How the fund works';
  ALTER TABLE "careers" ADD COLUMN "alumni_heading" varchar DEFAULT 'Our alumni';
  ALTER TABLE "careers" ADD COLUMN "alumni_note" varchar DEFAULT 'Where they work, study and take their next step.';
  ALTER TABLE "careers" ADD COLUMN "alumni_link_label" varchar DEFAULT 'Meet all alumni';
  ALTER TABLE "careers" ADD COLUMN "more_label" varchar DEFAULT 'And more…';
  ALTER TABLE "_careers_v" ADD COLUMN "version_alumni_heading" varchar DEFAULT 'Our alumni';
  ALTER TABLE "_careers_v" ADD COLUMN "version_alumni_note" varchar DEFAULT 'Where they work, study and take their next step.';
  ALTER TABLE "_careers_v" ADD COLUMN "version_alumni_link_label" varchar DEFAULT 'Meet all alumni';
  ALTER TABLE "_careers_v" ADD COLUMN "version_more_label" varchar DEFAULT 'And more…';
  ALTER TABLE "people_section" ADD COLUMN "featured_label" varchar DEFAULT 'Featured members';
  ALTER TABLE "people_section" ADD COLUMN "link_label" varchar DEFAULT 'Meet all members';
  ALTER TABLE "_people_section_v" ADD COLUMN "version_featured_label" varchar DEFAULT 'Featured members';
  ALTER TABLE "_people_section_v" ADD COLUMN "version_link_label" varchar DEFAULT 'Meet all members';
  ALTER TABLE "people_rels" ADD CONSTRAINT "people_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."people"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "people_rels" ADD CONSTRAINT "people_rels_organisations_fk" FOREIGN KEY ("organisations_id") REFERENCES "public"."organisations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_people_v_rels" ADD CONSTRAINT "_people_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_people_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_people_v_rels" ADD CONSTRAINT "_people_v_rels_organisations_fk" FOREIGN KEY ("organisations_id") REFERENCES "public"."organisations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "organisations" ADD CONSTRAINT "organisations_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "careers_rels" ADD CONSTRAINT "careers_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."careers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "careers_rels" ADD CONSTRAINT "careers_rels_organisations_fk" FOREIGN KEY ("organisations_id") REFERENCES "public"."organisations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_careers_v_rels" ADD CONSTRAINT "_careers_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_careers_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_careers_v_rels" ADD CONSTRAINT "_careers_v_rels_organisations_fk" FOREIGN KEY ("organisations_id") REFERENCES "public"."organisations"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "people_rels_order_idx" ON "people_rels" USING btree ("order");
  CREATE INDEX "people_rels_parent_idx" ON "people_rels" USING btree ("parent_id");
  CREATE INDEX "people_rels_path_idx" ON "people_rels" USING btree ("path");
  CREATE INDEX "people_rels_organisations_id_idx" ON "people_rels" USING btree ("organisations_id");
  CREATE INDEX "_people_v_rels_order_idx" ON "_people_v_rels" USING btree ("order");
  CREATE INDEX "_people_v_rels_parent_idx" ON "_people_v_rels" USING btree ("parent_id");
  CREATE INDEX "_people_v_rels_path_idx" ON "_people_v_rels" USING btree ("path");
  CREATE INDEX "_people_v_rels_organisations_id_idx" ON "_people_v_rels" USING btree ("organisations_id");
  CREATE UNIQUE INDEX "organisations_name_idx" ON "organisations" USING btree ("name");
  CREATE INDEX "organisations_logo_idx" ON "organisations" USING btree ("logo_id");
  CREATE INDEX "organisations_updated_at_idx" ON "organisations" USING btree ("updated_at");
  CREATE INDEX "organisations_created_at_idx" ON "organisations" USING btree ("created_at");
  CREATE INDEX "history_section__status_idx" ON "history_section" USING btree ("_status");
  CREATE INDEX "_history_section_v_version_version__status_idx" ON "_history_section_v" USING btree ("version__status");
  CREATE INDEX "_history_section_v_created_at_idx" ON "_history_section_v" USING btree ("created_at");
  CREATE INDEX "_history_section_v_updated_at_idx" ON "_history_section_v" USING btree ("updated_at");
  CREATE INDEX "_history_section_v_latest_idx" ON "_history_section_v" USING btree ("latest");
  CREATE INDEX "events_section__status_idx" ON "events_section" USING btree ("_status");
  CREATE INDEX "_events_section_v_version_version__status_idx" ON "_events_section_v" USING btree ("version__status");
  CREATE INDEX "_events_section_v_created_at_idx" ON "_events_section_v" USING btree ("created_at");
  CREATE INDEX "_events_section_v_updated_at_idx" ON "_events_section_v" USING btree ("updated_at");
  CREATE INDEX "_events_section_v_latest_idx" ON "_events_section_v" USING btree ("latest");
  CREATE INDEX "careers_rels_order_idx" ON "careers_rels" USING btree ("order");
  CREATE INDEX "careers_rels_parent_idx" ON "careers_rels" USING btree ("parent_id");
  CREATE INDEX "careers_rels_path_idx" ON "careers_rels" USING btree ("path");
  CREATE INDEX "careers_rels_organisations_id_idx" ON "careers_rels" USING btree ("organisations_id");
  CREATE INDEX "_careers_v_rels_order_idx" ON "_careers_v_rels" USING btree ("order");
  CREATE INDEX "_careers_v_rels_parent_idx" ON "_careers_v_rels" USING btree ("parent_id");
  CREATE INDEX "_careers_v_rels_path_idx" ON "_careers_v_rels" USING btree ("path");
  CREATE INDEX "_careers_v_rels_organisations_id_idx" ON "_careers_v_rels" USING btree ("organisations_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_organisations_fk" FOREIGN KEY ("organisations_id") REFERENCES "public"."organisations"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_organisations_id_idx" ON "payload_locked_documents_rels" USING btree ("organisations_id");
  ALTER TABLE "people" DROP COLUMN "occupations";
  ALTER TABLE "_people_v" DROP COLUMN "version_occupations";`)

  await convertLegacyLogos(payload, { people: [...people.values()], firms: firms.rows }, req);
  // The new homepage sections start from their field defaults, which match the copy the page had in code.
  for (const slug of ['history-section', 'events-section'] as const) {
    await payload.updateGlobal({ slug, data: { _status: 'published' }, req, context: { disableRevalidate: true } });
  }
  // Deployments must preserve editorial content. The presentation import is an
  // explicit operation (`npm run content:update`), or part of a fresh seed.
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "people_companies" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar
  );
  
  CREATE TABLE "_people_v_version_companies" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "careers_firms" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"logo_id" integer,
  	"url" varchar
  );
  
  CREATE TABLE "_careers_v_version_firms" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"logo_id" integer,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  ALTER TABLE "people_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_people_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "organisations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "history_section" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_history_section_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "events_section" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_events_section_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "careers_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_careers_v_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "people_rels" CASCADE;
  DROP TABLE "_people_v_rels" CASCADE;
  DROP TABLE "organisations" CASCADE;
  DROP TABLE "history_section" CASCADE;
  DROP TABLE "_history_section_v" CASCADE;
  DROP TABLE "events_section" CASCADE;
  DROP TABLE "_events_section_v" CASCADE;
  DROP TABLE "careers_rels" CASCADE;
  DROP TABLE "_careers_v_rels" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_organisations_fk";
  
  DROP INDEX IF EXISTS "payload_locked_documents_rels_organisations_id_idx";
  ALTER TABLE "people" ADD COLUMN "occupations" varchar;
  ALTER TABLE "_people_v" ADD COLUMN "version_occupations" varchar;
  ALTER TABLE "people_companies" ADD CONSTRAINT "people_companies_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."people"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_people_v_version_companies" ADD CONSTRAINT "_people_v_version_companies_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_people_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "careers_firms" ADD CONSTRAINT "careers_firms_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "careers_firms" ADD CONSTRAINT "careers_firms_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."careers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_careers_v_version_firms" ADD CONSTRAINT "_careers_v_version_firms_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_careers_v_version_firms" ADD CONSTRAINT "_careers_v_version_firms_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_careers_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "people_companies_order_idx" ON "people_companies" USING btree ("_order");
  CREATE INDEX "people_companies_parent_id_idx" ON "people_companies" USING btree ("_parent_id");
  CREATE INDEX "_people_v_version_companies_order_idx" ON "_people_v_version_companies" USING btree ("_order");
  CREATE INDEX "_people_v_version_companies_parent_id_idx" ON "_people_v_version_companies" USING btree ("_parent_id");
  CREATE INDEX "careers_firms_order_idx" ON "careers_firms" USING btree ("_order");
  CREATE INDEX "careers_firms_parent_id_idx" ON "careers_firms" USING btree ("_parent_id");
  CREATE INDEX "careers_firms_logo_idx" ON "careers_firms" USING btree ("logo_id");
  CREATE INDEX "_careers_v_version_firms_order_idx" ON "_careers_v_version_firms" USING btree ("_order");
  CREATE INDEX "_careers_v_version_firms_parent_id_idx" ON "_careers_v_version_firms" USING btree ("_parent_id");
  CREATE INDEX "_careers_v_version_firms_logo_idx" ON "_careers_v_version_firms" USING btree ("logo_id");
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "organisations_id";
  ALTER TABLE "what_we_do" DROP COLUMN "eyebrow";
  ALTER TABLE "what_we_do" DROP COLUMN "steps_label";
  ALTER TABLE "what_we_do" DROP COLUMN "fund_link_label";
  ALTER TABLE "_what_we_do_v" DROP COLUMN "version_eyebrow";
  ALTER TABLE "_what_we_do_v" DROP COLUMN "version_steps_label";
  ALTER TABLE "_what_we_do_v" DROP COLUMN "version_fund_link_label";
  ALTER TABLE "people_section" DROP COLUMN "featured_label";
  ALTER TABLE "people_section" DROP COLUMN "link_label";
  ALTER TABLE "_people_section_v" DROP COLUMN "version_featured_label";
  ALTER TABLE "_people_section_v" DROP COLUMN "version_link_label";
  ALTER TABLE "careers" DROP COLUMN "alumni_heading";
  ALTER TABLE "careers" DROP COLUMN "alumni_note";
  ALTER TABLE "careers" DROP COLUMN "alumni_link_label";
  ALTER TABLE "careers" DROP COLUMN "more_label";
  ALTER TABLE "_careers_v" DROP COLUMN "version_alumni_heading";
  ALTER TABLE "_careers_v" DROP COLUMN "version_alumni_note";
  ALTER TABLE "_careers_v" DROP COLUMN "version_alumni_link_label";
  ALTER TABLE "_careers_v" DROP COLUMN "version_more_label";
  DROP TYPE "public"."enum_organisations_type";
  DROP TYPE "public"."enum_history_section_status";
  DROP TYPE "public"."enum__history_section_v_version_status";
  DROP TYPE "public"."enum_events_section_status";
  DROP TYPE "public"."enum__events_section_v_version_status";`)
}
