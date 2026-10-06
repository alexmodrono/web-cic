import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_settings_social_links_platform" AS ENUM('linkedin', 'instagram', 'x', 'youtube', 'tiktok', 'facebook', 'threads', 'spotify', 'other');
  CREATE TABLE "settings_social_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"platform" "enum_settings_social_links_platform" NOT NULL,
  	"url" varchar NOT NULL,
  	"label" varchar
  );
  
  ALTER TABLE "settings_social_links" ADD CONSTRAINT "settings_social_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "settings_social_links_order_idx" ON "settings_social_links" USING btree ("_order");
  CREATE INDEX "settings_social_links_parent_id_idx" ON "settings_social_links" USING btree ("_parent_id");
  -- Carry the saved links into the list, LinkedIn first as the footer showed them.
  INSERT INTO "settings_social_links" ("_order", "_parent_id", "id", "platform", "url")
    SELECT 1, "id", substr(md5(random()::text), 1, 24), 'linkedin'::"enum_settings_social_links_platform", "linkedin" FROM "settings" WHERE coalesce("linkedin", '') <> ''
    UNION ALL
    SELECT 2, "id", substr(md5(random()::text), 1, 24), 'instagram'::"enum_settings_social_links_platform", "instagram" FROM "settings" WHERE coalesce("instagram", '') <> '';
  ALTER TABLE "settings" DROP COLUMN "instagram";
  ALTER TABLE "settings" DROP COLUMN "linkedin";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "settings" ADD COLUMN "instagram" varchar DEFAULT 'https://www.instagram.com/comillas.investmentclub/' NOT NULL;
  ALTER TABLE "settings" ADD COLUMN "linkedin" varchar DEFAULT 'https://www.linkedin.com/company/comillas-investment-club' NOT NULL;
  -- Restore the first LinkedIn and Instagram rows; other platforms have no column to return to.
  UPDATE "settings" s SET "linkedin" = l."url" FROM (SELECT DISTINCT ON ("_parent_id") "_parent_id", "url" FROM "settings_social_links" WHERE "platform" = 'linkedin' ORDER BY "_parent_id", "_order") l WHERE l."_parent_id" = s."id";
  UPDATE "settings" s SET "instagram" = l."url" FROM (SELECT DISTINCT ON ("_parent_id") "_parent_id", "url" FROM "settings_social_links" WHERE "platform" = 'instagram' ORDER BY "_parent_id", "_order") l WHERE l."_parent_id" = s."id";
  DROP TABLE "settings_social_links" CASCADE;
  DROP TYPE "public"."enum_settings_social_links_platform";`)
}
