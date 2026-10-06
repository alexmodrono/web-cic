import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "about_membership_history" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"period" varchar,
  	"members" numeric
  );
  
  CREATE TABLE "_about_v_version_membership_history" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"period" varchar,
  	"members" numeric,
  	"_uuid" varchar
  );
  
  ALTER TABLE "about" ALTER COLUMN "lead" SET DEFAULT 'Comillas Investment Club is the first financial society at Universidad Pontificia Comillas: a student community sharing a passion for finance.';
  ALTER TABLE "about" ALTER COLUMN "body" SET DEFAULT 'Founded in 2019 with 15 members, CIC grew to 1,417 by September 2026. Open to all students, the club connects its community through conferences, competitions, alumni mentoring and internship opportunities.';
  ALTER TABLE "_about_v" ALTER COLUMN "version_lead" SET DEFAULT 'Comillas Investment Club is the first financial society at Universidad Pontificia Comillas: a student community sharing a passion for finance.';
  ALTER TABLE "_about_v" ALTER COLUMN "version_body" SET DEFAULT 'Founded in 2019 with 15 members, CIC grew to 1,417 by September 2026. Open to all students, the club connects its community through conferences, competitions, alumni mentoring and internship opportunities.';
  ALTER TABLE "fund" ALTER COLUMN "lead" SET DEFAULT 'The CIC–Azvalor fund gives students a path from financial training to managing real capital. Analysts and associates join through a selection process, developing valuation skills and investment theses with guidance from sector teams.';
  ALTER TABLE "fund" ALTER COLUMN "body" SET DEFAULT 'Industry heads supervise research and training. An investment committee of industry heads and invited alumni evaluates associates’ theses, within a structure overseen by the Heads of the Fund.';
  ALTER TABLE "_fund_v" ALTER COLUMN "version_lead" SET DEFAULT 'The CIC–Azvalor fund gives students a path from financial training to managing real capital. Analysts and associates join through a selection process, developing valuation skills and investment theses with guidance from sector teams.';
  ALTER TABLE "_fund_v" ALTER COLUMN "version_body" SET DEFAULT 'Industry heads supervise research and training. An investment committee of industry heads and invited alumni evaluates associates’ theses, within a structure overseen by the Heads of the Fund.';
  ALTER TABLE "people_section" ALTER COLUMN "note" SET DEFAULT 'Meet the executive board.
  Board roster, 2026–2027.';
  ALTER TABLE "_people_section_v" ALTER COLUMN "version_note" SET DEFAULT 'Meet the executive board.
  Board roster, 2026–2027.';
  ALTER TABLE "about_membership_history" ADD CONSTRAINT "about_membership_history_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_v_version_membership_history" ADD CONSTRAINT "_about_v_version_membership_history_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "about_membership_history_order_idx" ON "about_membership_history" USING btree ("_order");
  CREATE INDEX "about_membership_history_parent_id_idx" ON "about_membership_history" USING btree ("_parent_id");
  CREATE INDEX "_about_v_version_membership_history_order_idx" ON "_about_v_version_membership_history" USING btree ("_order");
  CREATE INDEX "_about_v_version_membership_history_parent_id_idx" ON "_about_v_version_membership_history" USING btree ("_parent_id");`)
  // The presentation import writes fields added by later migrations, so 20261005_160132_logo_library_and_landing_copy runs it.
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "about_membership_history" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_about_v_version_membership_history" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "about_membership_history" CASCADE;
  DROP TABLE "_about_v_version_membership_history" CASCADE;
  ALTER TABLE "about" ALTER COLUMN "lead" SET DEFAULT 'We are a student community united by a curiosity for financial markets and the ambition to put our learning into practice.';
  ALTER TABLE "about" ALTER COLUMN "body" SET DEFAULT 'Founded in 2019, Comillas Investment Club brings together students across ICAI–ICADE through investment research, conversations with industry leaders and a network that extends beyond university.';
  ALTER TABLE "_about_v" ALTER COLUMN "version_lead" SET DEFAULT 'We are a student community united by a curiosity for financial markets and the ambition to put our learning into practice.';
  ALTER TABLE "_about_v" ALTER COLUMN "version_body" SET DEFAULT 'Founded in 2019, Comillas Investment Club brings together students across ICAI–ICADE through investment research, conversations with industry leaders and a network that extends beyond university.';
  ALTER TABLE "fund" ALTER COLUMN "lead" SET DEFAULT 'Our student-managed fund initiative brings the discipline of value investing into university life. Its purpose is to bridge classroom learning and real investment decisions.';
  ALTER TABLE "fund" ALTER COLUMN "body" SET DEFAULT 'Sector teams develop an investment thesis, challenge assumptions and present their analysis to an investment committee.';
  ALTER TABLE "_fund_v" ALTER COLUMN "version_lead" SET DEFAULT 'Our student-managed fund initiative brings the discipline of value investing into university life. Its purpose is to bridge classroom learning and real investment decisions.';
  ALTER TABLE "_fund_v" ALTER COLUMN "version_body" SET DEFAULT 'Sector teams develop an investment thesis, challenge assumptions and present their analysis to an investment committee.';
  ALTER TABLE "people_section" ALTER COLUMN "note" SET DEFAULT 'Meet the presidency.
  Board roster, 2025–2026.';
  ALTER TABLE "_people_section_v" ALTER COLUMN "version_note" SET DEFAULT 'Meet the presidency.
  Board roster, 2025–2026.';`)
}
