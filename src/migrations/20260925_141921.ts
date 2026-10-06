import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_people_group" ADD VALUE 'alumni';
  ALTER TYPE "public"."enum__people_v_version_group" ADD VALUE 'alumni';
  ALTER TABLE "fund" ALTER COLUMN "heading" SET DEFAULT 'Fund with real capital.
  Independent thinking.';
  ALTER TABLE "fund" ALTER COLUMN "universe_label" SET DEFAULT 'OUR SECTORS';
  ALTER TABLE "fund" ALTER COLUMN "universe" SET DEFAULT 'TMT / Industrials / Real estate / Natural resources / Consumer';
  ALTER TABLE "_fund_v" ALTER COLUMN "version_heading" SET DEFAULT 'Fund with real capital.
  Independent thinking.';
  ALTER TABLE "_fund_v" ALTER COLUMN "version_universe_label" SET DEFAULT 'OUR SECTORS';
  ALTER TABLE "_fund_v" ALTER COLUMN "version_universe" SET DEFAULT 'TMT / Industrials / Real estate / Natural resources / Consumer';
  ALTER TABLE "events" ADD COLUMN "year" numeric;
  ALTER TABLE "events" ADD COLUMN "date" timestamp(3) with time zone;
  ALTER TABLE "_events_v" ADD COLUMN "version_year" numeric;
  ALTER TABLE "_events_v" ADD COLUMN "version_date" timestamp(3) with time zone;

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
  
  ALTER TABLE "events" ADD COLUMN "linkedin" varchar;
  ALTER TABLE "_events_v" ADD COLUMN "version_linkedin" varchar;
  ALTER TABLE "people" ADD COLUMN "featured" boolean DEFAULT false;
  ALTER TABLE "_people_v" ADD COLUMN "version_featured" boolean DEFAULT false;
  ALTER TABLE "people_companies" ADD CONSTRAINT "people_companies_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."people"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_people_v_version_companies" ADD CONSTRAINT "_people_v_version_companies_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_people_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "people_companies_order_idx" ON "people_companies" USING btree ("_order");
  CREATE INDEX "people_companies_parent_id_idx" ON "people_companies" USING btree ("_parent_id");
  CREATE INDEX "_people_v_version_companies_order_idx" ON "_people_v_version_companies" USING btree ("_order");
  CREATE INDEX "_people_v_version_companies_parent_id_idx" ON "_people_v_version_companies" USING btree ("_parent_id");`)
  // Editorial data is imported by the next migration, after these enum changes commit.
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   UPDATE "people" p SET "occupations" = c.names FROM (
     SELECT "_parent_id", string_agg("name", ', ' ORDER BY "_order") AS names
     FROM "people_companies" GROUP BY "_parent_id"
   ) c WHERE p."id" = c."_parent_id";
  UPDATE "_people_v" p SET "version_occupations" = c.names FROM (
     SELECT "_parent_id", string_agg("name", ', ' ORDER BY "_order") AS names
     FROM "_people_v_version_companies" GROUP BY "_parent_id"
   ) c WHERE p."id" = c."_parent_id";

   DROP TABLE "people_companies" CASCADE;
  DROP TABLE "_people_v_version_companies" CASCADE;
  ALTER TABLE "events" DROP COLUMN "linkedin";
  ALTER TABLE "_events_v" DROP COLUMN "version_linkedin";
  ALTER TABLE "people" DROP COLUMN "featured";
  ALTER TABLE "_people_v" DROP COLUMN "version_featured";
   UPDATE "people" SET "group" = 'board' WHERE "group" = 'alumni';
  UPDATE "_people_v" SET "version_group" = 'board' WHERE "version_group" = 'alumni';
  ALTER TABLE "people" ALTER COLUMN "group" SET DATA TYPE text;
  ALTER TABLE "people" ALTER COLUMN "group" SET DEFAULT 'board'::text;
  DROP TYPE "public"."enum_people_group";
  CREATE TYPE "public"."enum_people_group" AS ENUM('presidency', 'board');
  ALTER TABLE "people" ALTER COLUMN "group" SET DEFAULT 'board'::"public"."enum_people_group";
  ALTER TABLE "people" ALTER COLUMN "group" SET DATA TYPE "public"."enum_people_group" USING "group"::"public"."enum_people_group";
  ALTER TABLE "_people_v" ALTER COLUMN "version_group" SET DATA TYPE text;
  ALTER TABLE "_people_v" ALTER COLUMN "version_group" SET DEFAULT 'board'::text;
  DROP TYPE "public"."enum__people_v_version_group";
  CREATE TYPE "public"."enum__people_v_version_group" AS ENUM('presidency', 'board');
  ALTER TABLE "_people_v" ALTER COLUMN "version_group" SET DEFAULT 'board'::"public"."enum__people_v_version_group";
  ALTER TABLE "_people_v" ALTER COLUMN "version_group" SET DATA TYPE "public"."enum__people_v_version_group" USING "version_group"::"public"."enum__people_v_version_group";
  ALTER TABLE "fund" ALTER COLUMN "heading" SET DEFAULT 'Real research.
  Independent thinking.';
  ALTER TABLE "fund" ALTER COLUMN "universe_label" SET DEFAULT 'OUR RESEARCH UNIVERSE';
  ALTER TABLE "fund" ALTER COLUMN "universe" SET DEFAULT 'Industrials / TMT / Natural resources / Real assets / Consumer';
  ALTER TABLE "_fund_v" ALTER COLUMN "version_heading" SET DEFAULT 'Real research.
  Independent thinking.';
  ALTER TABLE "_fund_v" ALTER COLUMN "version_universe_label" SET DEFAULT 'OUR RESEARCH UNIVERSE';
  ALTER TABLE "_fund_v" ALTER COLUMN "version_universe" SET DEFAULT 'Industrials / TMT / Natural resources / Real assets / Consumer';
  ALTER TABLE "events" DROP COLUMN "year";
  ALTER TABLE "events" DROP COLUMN "date";
  ALTER TABLE "_events_v" DROP COLUMN "version_year";
  ALTER TABLE "_events_v" DROP COLUMN "version_date";`)
}
