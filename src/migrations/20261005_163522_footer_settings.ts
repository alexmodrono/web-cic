import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "settings" ADD COLUMN "footer_explore_label" varchar DEFAULT 'Explore' NOT NULL;
  ALTER TABLE "settings" ADD COLUMN "footer_club_label" varchar DEFAULT 'The club' NOT NULL;
  ALTER TABLE "settings" ADD COLUMN "footer_join_heading" varchar DEFAULT 'Join us' NOT NULL;
  ALTER TABLE "settings" ADD COLUMN "footer_join_text" varchar DEFAULT 'Membership is open to every Comillas student, whatever you study.' NOT NULL;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "settings" DROP COLUMN "footer_explore_label";
  ALTER TABLE "settings" DROP COLUMN "footer_club_label";
  ALTER TABLE "settings" DROP COLUMN "footer_join_heading";
  ALTER TABLE "settings" DROP COLUMN "footer_join_text";`)
}
