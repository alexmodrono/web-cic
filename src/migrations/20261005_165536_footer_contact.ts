import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "settings_contact_topics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"subject" varchar NOT NULL
  );
  
  ALTER TABLE "settings" ADD COLUMN "address" varchar DEFAULT E'Universidad Pontificia Comillas – ICADE\\nCalle de Alberto Aguilera, 23\\n28015 Madrid' NOT NULL;
  ALTER TABLE "settings" ADD COLUMN "maps_url" varchar DEFAULT 'https://www.google.com/maps/search/?api=1&query=Universidad+Pontificia+Comillas+ICADE%2C+Calle+de+Alberto+Aguilera+23%2C+28015+Madrid' NOT NULL;
  ALTER TABLE "settings" ADD COLUMN "contact_heading" varchar DEFAULT 'Write to us' NOT NULL;
  ALTER TABLE "settings" ADD COLUMN "contact_text" varchar DEFAULT 'Choose a topic and your mail app opens with the email ready to send.' NOT NULL;
  ALTER TABLE "settings" ADD COLUMN "whatsapp_url" varchar;
  ALTER TABLE "settings" ADD COLUMN "whatsapp_heading" varchar DEFAULT 'Join us on WhatsApp' NOT NULL;
  ALTER TABLE "settings" ADD COLUMN "whatsapp_text" varchar DEFAULT 'Join the club’s WhatsApp group from your phone.' NOT NULL;
  ALTER TABLE "settings_contact_topics" ADD CONSTRAINT "settings_contact_topics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "settings_contact_topics_order_idx" ON "settings_contact_topics" USING btree ("_order");
  CREATE INDEX "settings_contact_topics_parent_id_idx" ON "settings_contact_topics" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "settings_contact_topics" CASCADE;
  ALTER TABLE "settings" DROP COLUMN "address";
  ALTER TABLE "settings" DROP COLUMN "maps_url";
  ALTER TABLE "settings" DROP COLUMN "contact_heading";
  ALTER TABLE "settings" DROP COLUMN "contact_text";
  ALTER TABLE "settings" DROP COLUMN "whatsapp_url";
  ALTER TABLE "settings" DROP COLUMN "whatsapp_heading";
  ALTER TABLE "settings" DROP COLUMN "whatsapp_text";`)
}
