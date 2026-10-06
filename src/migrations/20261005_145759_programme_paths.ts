import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "what_we_do" ALTER COLUMN "heading" SET DEFAULT 'Find your place';
  ALTER TABLE "what_we_do" ALTER COLUMN "accent" SET DEFAULT 'at CIC.';
  ALTER TABLE "what_we_do" ALTER COLUMN "tagline" SET DEFAULT 'Membership is open to every Comillas student. Two selective programmes lead into the CIC–Azvalor fund.';
  ALTER TABLE "what_we_do" ALTER COLUMN "enquire_label" SET DEFAULT 'Become a member';
  ALTER TABLE "_what_we_do_v" ALTER COLUMN "version_heading" SET DEFAULT 'Find your place';
  ALTER TABLE "_what_we_do_v" ALTER COLUMN "version_accent" SET DEFAULT 'at CIC.';
  ALTER TABLE "_what_we_do_v" ALTER COLUMN "version_tagline" SET DEFAULT 'Membership is open to every Comillas student. Two selective programmes lead into the CIC–Azvalor fund.';
  ALTER TABLE "_what_we_do_v" ALTER COLUMN "version_enquire_label" SET DEFAULT 'Become a member';
  ALTER TABLE "programmes" ADD COLUMN "audience" varchar;
  ALTER TABLE "programmes" ADD COLUMN "selection" varchar;
  ALTER TABLE "_programmes_v" ADD COLUMN "version_audience" varchar;
  ALTER TABLE "_programmes_v" ADD COLUMN "version_selection" varchar;`)
  // The programme import runs in 20261005_160132_logo_library_and_landing_copy, after the last schema change.
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "what_we_do" ALTER COLUMN "heading" SET DEFAULT 'Curiosity, put';
  ALTER TABLE "what_we_do" ALTER COLUMN "accent" SET DEFAULT 'into practice.';
  ALTER TABLE "what_we_do" ALTER COLUMN "tagline" SET DEFAULT 'Find your starting point.
  Build the knowledge to go further.';
  ALTER TABLE "what_we_do" ALTER COLUMN "enquire_label" SET DEFAULT 'Enquire about the programme';
  ALTER TABLE "_what_we_do_v" ALTER COLUMN "version_heading" SET DEFAULT 'Curiosity, put';
  ALTER TABLE "_what_we_do_v" ALTER COLUMN "version_accent" SET DEFAULT 'into practice.';
  ALTER TABLE "_what_we_do_v" ALTER COLUMN "version_tagline" SET DEFAULT 'Find your starting point.
  Build the knowledge to go further.';
  ALTER TABLE "_what_we_do_v" ALTER COLUMN "version_enquire_label" SET DEFAULT 'Enquire about the programme';
  ALTER TABLE "programmes" DROP COLUMN "audience";
  ALTER TABLE "programmes" DROP COLUMN "selection";
  ALTER TABLE "_programmes_v" DROP COLUMN "version_audience";
  ALTER TABLE "_programmes_v" DROP COLUMN "version_selection";`)
}
