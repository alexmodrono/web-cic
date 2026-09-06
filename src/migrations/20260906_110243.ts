import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_programmes_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__programmes_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_events_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__events_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_people_group" AS ENUM('presidency', 'board');
  CREATE TYPE "public"."enum_people_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__people_v_version_group" AS ENUM('presidency', 'board');
  CREATE TYPE "public"."enum__people_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_users_role" AS ENUM('admin', 'editor', 'contributor');
  CREATE TYPE "public"."enum_hero_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__hero_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_about_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__about_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_what_we_do_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__what_we_do_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_fund_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__fund_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_beyond_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__beyond_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_careers_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__careers_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_people_section_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__people_section_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_contact_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__contact_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "programmes" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"title" varchar,
  	"summary" varchar,
  	"description" varchar,
  	"tags" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_programmes_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_programmes_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_title" varchar,
  	"version_summary" varchar,
  	"version_description" varchar,
  	"version_tags" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__programmes_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "events" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"title" varchar,
  	"tag" varchar,
  	"text" varchar,
  	"image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_events_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_events_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_title" varchar,
  	"version_tag" varchar,
  	"version_text" varchar,
  	"version_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__events_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "people" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"name" varchar,
  	"role" varchar,
  	"group" "enum_people_group" DEFAULT 'board',
  	"photo_id" integer,
  	"studies" varchar,
  	"occupations" varchar,
  	"linkedin" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_people_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_people_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_name" varchar,
  	"version_role" varchar,
  	"version_group" "enum__people_v_version_group" DEFAULT 'board',
  	"version_photo_id" integer,
  	"version_studies" varchar,
  	"version_occupations" varchar,
  	"version_linkedin" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__people_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"role" "enum_users_role" DEFAULT 'editor' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"programmes_id" integer,
  	"events_id" integer,
  	"people_id" integer,
  	"media_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "hero" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT 'COMILLAS INVESTMENT CLUB',
  	"heading" varchar DEFAULT 'Invest in
  your',
  	"accent" varchar DEFAULT 'potential.',
  	"tagline" varchar DEFAULT 'A shared curiosity for finance.
  A community that takes you further.',
  	"button_label" varchar DEFAULT 'Discover the club',
  	"top_left" varchar DEFAULT 'STUDENT LED. COMILLAS ROOTED.',
  	"top_right" varchar DEFAULT 'MADRID, EST. 2019',
  	"foot_left" varchar DEFAULT 'UNIVERSIDAD PONTIFICIA COMILLAS · ICAI–ICADE',
  	"scroll_hint" varchar DEFAULT 'SCROLL TO MOVE THROUGH CAMPUS',
  	"_status" "enum_hero_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_hero_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_eyebrow" varchar DEFAULT 'COMILLAS INVESTMENT CLUB',
  	"version_heading" varchar DEFAULT 'Invest in
  your',
  	"version_accent" varchar DEFAULT 'potential.',
  	"version_tagline" varchar DEFAULT 'A shared curiosity for finance.
  A community that takes you further.',
  	"version_button_label" varchar DEFAULT 'Discover the club',
  	"version_top_left" varchar DEFAULT 'STUDENT LED. COMILLAS ROOTED.',
  	"version_top_right" varchar DEFAULT 'MADRID, EST. 2019',
  	"version_foot_left" varchar DEFAULT 'UNIVERSIDAD PONTIFICIA COMILLAS · ICAI–ICADE',
  	"version_scroll_hint" varchar DEFAULT 'SCROLL TO MOVE THROUGH CAMPUS',
  	"version__status" "enum__hero_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "about_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "about" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT '01 / THE CLUB',
  	"heading" varchar DEFAULT 'A common interest.',
  	"accent" varchar DEFAULT 'Uncommon ambition.',
  	"lead" varchar DEFAULT 'We are a student community united by a curiosity for financial markets and the ambition to put our learning into practice.',
  	"body" varchar DEFAULT 'Founded in 2019, Comillas Investment Club brings together students across ICAI–ICADE through investment research, conversations with industry leaders and a network that extends beyond university.',
  	"link_label" varchar DEFAULT 'Meet our community',
  	"_status" "enum_about_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_about_v_version_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_about_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_label" varchar DEFAULT '01 / THE CLUB',
  	"version_heading" varchar DEFAULT 'A common interest.',
  	"version_accent" varchar DEFAULT 'Uncommon ambition.',
  	"version_lead" varchar DEFAULT 'We are a student community united by a curiosity for financial markets and the ambition to put our learning into practice.',
  	"version_body" varchar DEFAULT 'Founded in 2019, Comillas Investment Club brings together students across ICAI–ICADE through investment research, conversations with industry leaders and a network that extends beyond university.',
  	"version_link_label" varchar DEFAULT 'Meet our community',
  	"version__status" "enum__about_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "what_we_do" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT '02 / WHAT WE DO',
  	"heading" varchar DEFAULT 'Curiosity, put',
  	"accent" varchar DEFAULT 'into practice.',
  	"tagline" varchar DEFAULT 'Find your starting point.
  Build the knowledge to go further.',
  	"enquire_label" varchar DEFAULT 'Enquire about the programme',
  	"_status" "enum_what_we_do_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_what_we_do_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_label" varchar DEFAULT '02 / WHAT WE DO',
  	"version_heading" varchar DEFAULT 'Curiosity, put',
  	"version_accent" varchar DEFAULT 'into practice.',
  	"version_tagline" varchar DEFAULT 'Find your starting point.
  Build the knowledge to go further.',
  	"version_enquire_label" varchar DEFAULT 'Enquire about the programme',
  	"version__status" "enum__what_we_do_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "fund_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "fund" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT '03 / THE INVESTMENT FUND',
  	"heading" varchar DEFAULT 'Real research.
  Independent thinking.',
  	"accent" varchar DEFAULT 'Long-term conviction.',
  	"lead" varchar DEFAULT 'Our student-managed fund initiative brings the discipline of value investing into university life. Its purpose is to bridge classroom learning and real investment decisions.',
  	"body" varchar DEFAULT 'Sector teams develop an investment thesis, challenge assumptions and present their analysis to an investment committee.',
  	"link_label" varchar DEFAULT 'Explore the fund with us',
  	"universe_label" varchar DEFAULT 'OUR RESEARCH UNIVERSE',
  	"universe" varchar DEFAULT 'Industrials / TMT / Natural resources / Real assets / Consumer',
  	"_status" "enum_fund_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_fund_v_version_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_fund_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_label" varchar DEFAULT '03 / THE INVESTMENT FUND',
  	"version_heading" varchar DEFAULT 'Real research.
  Independent thinking.',
  	"version_accent" varchar DEFAULT 'Long-term conviction.',
  	"version_lead" varchar DEFAULT 'Our student-managed fund initiative brings the discipline of value investing into university life. Its purpose is to bridge classroom learning and real investment decisions.',
  	"version_body" varchar DEFAULT 'Sector teams develop an investment thesis, challenge assumptions and present their analysis to an investment committee.',
  	"version_link_label" varchar DEFAULT 'Explore the fund with us',
  	"version_universe_label" varchar DEFAULT 'OUR RESEARCH UNIVERSE',
  	"version_universe" varchar DEFAULT 'Industrials / TMT / Natural resources / Real assets / Consumer',
  	"version__status" "enum__fund_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "beyond" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT '04 / BEYOND THE CLASSROOM',
  	"heading" varchar DEFAULT 'A seat at',
  	"accent" varchar DEFAULT 'the conversation.',
  	"link_label" varchar DEFAULT 'Latest from the club',
  	"link_url" varchar DEFAULT 'https://www.linkedin.com/company/comillas-investment-club',
  	"_status" "enum_beyond_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_beyond_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_label" varchar DEFAULT '04 / BEYOND THE CLASSROOM',
  	"version_heading" varchar DEFAULT 'A seat at',
  	"version_accent" varchar DEFAULT 'the conversation.',
  	"version_link_label" varchar DEFAULT 'Latest from the club',
  	"version_link_url" varchar DEFAULT 'https://www.linkedin.com/company/comillas-investment-club',
  	"version__status" "enum__beyond_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "careers_firms" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"logo_id" integer,
  	"url" varchar
  );
  
  CREATE TABLE "careers_awards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "careers" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT '05 / CAREERS & ALUMNI',
  	"heading" varchar DEFAULT 'Your next chapter',
  	"accent" varchar DEFAULT 'starts here.',
  	"lead" varchar DEFAULT 'Discover where a career in finance can take you, with alumni mentoring, technical preparation and exposure to professionals in investment banking, private equity and asset management.',
  	"body" varchar DEFAULT 'Our alumni’s paths include leading firms and universities.',
  	"firms_label" varchar DEFAULT 'Where our alumni work and study',
  	"recognition_label" varchar DEFAULT 'RECOGNITION / 2024–25',
  	"_status" "enum_careers_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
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
  
  CREATE TABLE "_careers_v_version_awards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_careers_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_label" varchar DEFAULT '05 / CAREERS & ALUMNI',
  	"version_heading" varchar DEFAULT 'Your next chapter',
  	"version_accent" varchar DEFAULT 'starts here.',
  	"version_lead" varchar DEFAULT 'Discover where a career in finance can take you, with alumni mentoring, technical preparation and exposure to professionals in investment banking, private equity and asset management.',
  	"version_body" varchar DEFAULT 'Our alumni’s paths include leading firms and universities.',
  	"version_firms_label" varchar DEFAULT 'Where our alumni work and study',
  	"version_recognition_label" varchar DEFAULT 'RECOGNITION / 2024–25',
  	"version__status" "enum__careers_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "people_section" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT '06 / THE PEOPLE',
  	"heading" varchar DEFAULT 'Built by students.',
  	"accent" varchar DEFAULT 'For students.',
  	"note" varchar DEFAULT 'Meet the presidency.
  Board roster, 2025–2026.',
  	"wider_label" varchar DEFAULT 'THE EXECUTIVE BOARD',
  	"_status" "enum_people_section_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_people_section_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_label" varchar DEFAULT '06 / THE PEOPLE',
  	"version_heading" varchar DEFAULT 'Built by students.',
  	"version_accent" varchar DEFAULT 'For students.',
  	"version_note" varchar DEFAULT 'Meet the presidency.
  Board roster, 2025–2026.',
  	"version_wider_label" varchar DEFAULT 'THE EXECUTIVE BOARD',
  	"version__status" "enum__people_section_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "contact" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT '07 / YOUR NEXT MOVE',
  	"heading" varchar DEFAULT 'Good company.',
  	"accent" varchar DEFAULT 'Better possibilities.',
  	"text" varchar DEFAULT 'Interested in joining, sharing your experience or collaborating with the club? Let’s start a conversation.',
  	"button_label" varchar DEFAULT 'Get in touch',
  	"_status" "enum_contact_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_contact_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_label" varchar DEFAULT '07 / YOUR NEXT MOVE',
  	"version_heading" varchar DEFAULT 'Good company.',
  	"version_accent" varchar DEFAULT 'Better possibilities.',
  	"version_text" varchar DEFAULT 'Interested in joining, sharing your experience or collaborating with the club? Let’s start a conversation.',
  	"version_button_label" varchar DEFAULT 'Get in touch',
  	"version__status" "enum__contact_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"email" varchar DEFAULT 'contact@comillasinvestmentclub.com' NOT NULL,
  	"join_label" varchar DEFAULT 'Join the club' NOT NULL,
  	"instagram" varchar DEFAULT 'https://www.instagram.com/comillas.investmentclub/' NOT NULL,
  	"linkedin" varchar DEFAULT 'https://www.linkedin.com/company/comillas-investment-club' NOT NULL,
  	"footer_location" varchar DEFAULT 'Madrid, Spain' NOT NULL,
  	"footer_tagline" varchar DEFAULT 'A student community. Since 2019.' NOT NULL,
  	"legal" varchar DEFAULT 'Comillas Investment Club. Independent student association. This website does not imply institutional endorsement by Universidad Pontificia Comillas.' NOT NULL,
  	"meta_title" varchar DEFAULT 'Comillas Investment Club | Invest in your potential' NOT NULL,
  	"meta_description" varchar DEFAULT 'The student finance community at Comillas ICAI–ICADE. Discover our investment programmes, events and alumni network. Founded in Madrid in 2019.' NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "_programmes_v" ADD CONSTRAINT "_programmes_v_parent_id_programmes_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."programmes"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "events" ADD CONSTRAINT "events_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v" ADD CONSTRAINT "_events_v_parent_id_events_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."events"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v" ADD CONSTRAINT "_events_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "people" ADD CONSTRAINT "people_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_people_v" ADD CONSTRAINT "_people_v_parent_id_people_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."people"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_people_v" ADD CONSTRAINT "_people_v_version_photo_id_media_id_fk" FOREIGN KEY ("version_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_programmes_fk" FOREIGN KEY ("programmes_id") REFERENCES "public"."programmes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_people_fk" FOREIGN KEY ("people_id") REFERENCES "public"."people"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_stats" ADD CONSTRAINT "about_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_v_version_stats" ADD CONSTRAINT "_about_v_version_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "fund_steps" ADD CONSTRAINT "fund_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."fund"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_fund_v_version_steps" ADD CONSTRAINT "_fund_v_version_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_fund_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "careers_firms" ADD CONSTRAINT "careers_firms_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "careers_firms" ADD CONSTRAINT "careers_firms_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."careers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "careers_awards" ADD CONSTRAINT "careers_awards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."careers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_careers_v_version_firms" ADD CONSTRAINT "_careers_v_version_firms_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_careers_v_version_firms" ADD CONSTRAINT "_careers_v_version_firms_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_careers_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_careers_v_version_awards" ADD CONSTRAINT "_careers_v_version_awards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_careers_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "programmes__order_idx" ON "programmes" USING btree ("_order");
  CREATE INDEX "programmes_updated_at_idx" ON "programmes" USING btree ("updated_at");
  CREATE INDEX "programmes_created_at_idx" ON "programmes" USING btree ("created_at");
  CREATE INDEX "programmes__status_idx" ON "programmes" USING btree ("_status");
  CREATE INDEX "_programmes_v_parent_idx" ON "_programmes_v" USING btree ("parent_id");
  CREATE INDEX "_programmes_v_version_version__order_idx" ON "_programmes_v" USING btree ("version__order");
  CREATE INDEX "_programmes_v_version_version_updated_at_idx" ON "_programmes_v" USING btree ("version_updated_at");
  CREATE INDEX "_programmes_v_version_version_created_at_idx" ON "_programmes_v" USING btree ("version_created_at");
  CREATE INDEX "_programmes_v_version_version__status_idx" ON "_programmes_v" USING btree ("version__status");
  CREATE INDEX "_programmes_v_created_at_idx" ON "_programmes_v" USING btree ("created_at");
  CREATE INDEX "_programmes_v_updated_at_idx" ON "_programmes_v" USING btree ("updated_at");
  CREATE INDEX "_programmes_v_latest_idx" ON "_programmes_v" USING btree ("latest");
  CREATE INDEX "events__order_idx" ON "events" USING btree ("_order");
  CREATE INDEX "events_image_idx" ON "events" USING btree ("image_id");
  CREATE INDEX "events_updated_at_idx" ON "events" USING btree ("updated_at");
  CREATE INDEX "events_created_at_idx" ON "events" USING btree ("created_at");
  CREATE INDEX "events__status_idx" ON "events" USING btree ("_status");
  CREATE INDEX "_events_v_parent_idx" ON "_events_v" USING btree ("parent_id");
  CREATE INDEX "_events_v_version_version__order_idx" ON "_events_v" USING btree ("version__order");
  CREATE INDEX "_events_v_version_version_image_idx" ON "_events_v" USING btree ("version_image_id");
  CREATE INDEX "_events_v_version_version_updated_at_idx" ON "_events_v" USING btree ("version_updated_at");
  CREATE INDEX "_events_v_version_version_created_at_idx" ON "_events_v" USING btree ("version_created_at");
  CREATE INDEX "_events_v_version_version__status_idx" ON "_events_v" USING btree ("version__status");
  CREATE INDEX "_events_v_created_at_idx" ON "_events_v" USING btree ("created_at");
  CREATE INDEX "_events_v_updated_at_idx" ON "_events_v" USING btree ("updated_at");
  CREATE INDEX "_events_v_latest_idx" ON "_events_v" USING btree ("latest");
  CREATE INDEX "people__order_idx" ON "people" USING btree ("_order");
  CREATE INDEX "people_photo_idx" ON "people" USING btree ("photo_id");
  CREATE INDEX "people_updated_at_idx" ON "people" USING btree ("updated_at");
  CREATE INDEX "people_created_at_idx" ON "people" USING btree ("created_at");
  CREATE INDEX "people__status_idx" ON "people" USING btree ("_status");
  CREATE INDEX "_people_v_parent_idx" ON "_people_v" USING btree ("parent_id");
  CREATE INDEX "_people_v_version_version__order_idx" ON "_people_v" USING btree ("version__order");
  CREATE INDEX "_people_v_version_version_photo_idx" ON "_people_v" USING btree ("version_photo_id");
  CREATE INDEX "_people_v_version_version_updated_at_idx" ON "_people_v" USING btree ("version_updated_at");
  CREATE INDEX "_people_v_version_version_created_at_idx" ON "_people_v" USING btree ("version_created_at");
  CREATE INDEX "_people_v_version_version__status_idx" ON "_people_v" USING btree ("version__status");
  CREATE INDEX "_people_v_created_at_idx" ON "_people_v" USING btree ("created_at");
  CREATE INDEX "_people_v_updated_at_idx" ON "_people_v" USING btree ("updated_at");
  CREATE INDEX "_people_v_latest_idx" ON "_people_v" USING btree ("latest");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_programmes_id_idx" ON "payload_locked_documents_rels" USING btree ("programmes_id");
  CREATE INDEX "payload_locked_documents_rels_events_id_idx" ON "payload_locked_documents_rels" USING btree ("events_id");
  CREATE INDEX "payload_locked_documents_rels_people_id_idx" ON "payload_locked_documents_rels" USING btree ("people_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "hero__status_idx" ON "hero" USING btree ("_status");
  CREATE INDEX "_hero_v_version_version__status_idx" ON "_hero_v" USING btree ("version__status");
  CREATE INDEX "_hero_v_created_at_idx" ON "_hero_v" USING btree ("created_at");
  CREATE INDEX "_hero_v_updated_at_idx" ON "_hero_v" USING btree ("updated_at");
  CREATE INDEX "_hero_v_latest_idx" ON "_hero_v" USING btree ("latest");
  CREATE INDEX "about_stats_order_idx" ON "about_stats" USING btree ("_order");
  CREATE INDEX "about_stats_parent_id_idx" ON "about_stats" USING btree ("_parent_id");
  CREATE INDEX "about__status_idx" ON "about" USING btree ("_status");
  CREATE INDEX "_about_v_version_stats_order_idx" ON "_about_v_version_stats" USING btree ("_order");
  CREATE INDEX "_about_v_version_stats_parent_id_idx" ON "_about_v_version_stats" USING btree ("_parent_id");
  CREATE INDEX "_about_v_version_version__status_idx" ON "_about_v" USING btree ("version__status");
  CREATE INDEX "_about_v_created_at_idx" ON "_about_v" USING btree ("created_at");
  CREATE INDEX "_about_v_updated_at_idx" ON "_about_v" USING btree ("updated_at");
  CREATE INDEX "_about_v_latest_idx" ON "_about_v" USING btree ("latest");
  CREATE INDEX "what_we_do__status_idx" ON "what_we_do" USING btree ("_status");
  CREATE INDEX "_what_we_do_v_version_version__status_idx" ON "_what_we_do_v" USING btree ("version__status");
  CREATE INDEX "_what_we_do_v_created_at_idx" ON "_what_we_do_v" USING btree ("created_at");
  CREATE INDEX "_what_we_do_v_updated_at_idx" ON "_what_we_do_v" USING btree ("updated_at");
  CREATE INDEX "_what_we_do_v_latest_idx" ON "_what_we_do_v" USING btree ("latest");
  CREATE INDEX "fund_steps_order_idx" ON "fund_steps" USING btree ("_order");
  CREATE INDEX "fund_steps_parent_id_idx" ON "fund_steps" USING btree ("_parent_id");
  CREATE INDEX "fund__status_idx" ON "fund" USING btree ("_status");
  CREATE INDEX "_fund_v_version_steps_order_idx" ON "_fund_v_version_steps" USING btree ("_order");
  CREATE INDEX "_fund_v_version_steps_parent_id_idx" ON "_fund_v_version_steps" USING btree ("_parent_id");
  CREATE INDEX "_fund_v_version_version__status_idx" ON "_fund_v" USING btree ("version__status");
  CREATE INDEX "_fund_v_created_at_idx" ON "_fund_v" USING btree ("created_at");
  CREATE INDEX "_fund_v_updated_at_idx" ON "_fund_v" USING btree ("updated_at");
  CREATE INDEX "_fund_v_latest_idx" ON "_fund_v" USING btree ("latest");
  CREATE INDEX "beyond__status_idx" ON "beyond" USING btree ("_status");
  CREATE INDEX "_beyond_v_version_version__status_idx" ON "_beyond_v" USING btree ("version__status");
  CREATE INDEX "_beyond_v_created_at_idx" ON "_beyond_v" USING btree ("created_at");
  CREATE INDEX "_beyond_v_updated_at_idx" ON "_beyond_v" USING btree ("updated_at");
  CREATE INDEX "_beyond_v_latest_idx" ON "_beyond_v" USING btree ("latest");
  CREATE INDEX "careers_firms_order_idx" ON "careers_firms" USING btree ("_order");
  CREATE INDEX "careers_firms_parent_id_idx" ON "careers_firms" USING btree ("_parent_id");
  CREATE INDEX "careers_firms_logo_idx" ON "careers_firms" USING btree ("logo_id");
  CREATE INDEX "careers_awards_order_idx" ON "careers_awards" USING btree ("_order");
  CREATE INDEX "careers_awards_parent_id_idx" ON "careers_awards" USING btree ("_parent_id");
  CREATE INDEX "careers__status_idx" ON "careers" USING btree ("_status");
  CREATE INDEX "_careers_v_version_firms_order_idx" ON "_careers_v_version_firms" USING btree ("_order");
  CREATE INDEX "_careers_v_version_firms_parent_id_idx" ON "_careers_v_version_firms" USING btree ("_parent_id");
  CREATE INDEX "_careers_v_version_firms_logo_idx" ON "_careers_v_version_firms" USING btree ("logo_id");
  CREATE INDEX "_careers_v_version_awards_order_idx" ON "_careers_v_version_awards" USING btree ("_order");
  CREATE INDEX "_careers_v_version_awards_parent_id_idx" ON "_careers_v_version_awards" USING btree ("_parent_id");
  CREATE INDEX "_careers_v_version_version__status_idx" ON "_careers_v" USING btree ("version__status");
  CREATE INDEX "_careers_v_created_at_idx" ON "_careers_v" USING btree ("created_at");
  CREATE INDEX "_careers_v_updated_at_idx" ON "_careers_v" USING btree ("updated_at");
  CREATE INDEX "_careers_v_latest_idx" ON "_careers_v" USING btree ("latest");
  CREATE INDEX "people_section__status_idx" ON "people_section" USING btree ("_status");
  CREATE INDEX "_people_section_v_version_version__status_idx" ON "_people_section_v" USING btree ("version__status");
  CREATE INDEX "_people_section_v_created_at_idx" ON "_people_section_v" USING btree ("created_at");
  CREATE INDEX "_people_section_v_updated_at_idx" ON "_people_section_v" USING btree ("updated_at");
  CREATE INDEX "_people_section_v_latest_idx" ON "_people_section_v" USING btree ("latest");
  CREATE INDEX "contact__status_idx" ON "contact" USING btree ("_status");
  CREATE INDEX "_contact_v_version_version__status_idx" ON "_contact_v" USING btree ("version__status");
  CREATE INDEX "_contact_v_created_at_idx" ON "_contact_v" USING btree ("created_at");
  CREATE INDEX "_contact_v_updated_at_idx" ON "_contact_v" USING btree ("updated_at");
  CREATE INDEX "_contact_v_latest_idx" ON "_contact_v" USING btree ("latest");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "programmes" CASCADE;
  DROP TABLE "_programmes_v" CASCADE;
  DROP TABLE "events" CASCADE;
  DROP TABLE "_events_v" CASCADE;
  DROP TABLE "people" CASCADE;
  DROP TABLE "_people_v" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "hero" CASCADE;
  DROP TABLE "_hero_v" CASCADE;
  DROP TABLE "about_stats" CASCADE;
  DROP TABLE "about" CASCADE;
  DROP TABLE "_about_v_version_stats" CASCADE;
  DROP TABLE "_about_v" CASCADE;
  DROP TABLE "what_we_do" CASCADE;
  DROP TABLE "_what_we_do_v" CASCADE;
  DROP TABLE "fund_steps" CASCADE;
  DROP TABLE "fund" CASCADE;
  DROP TABLE "_fund_v_version_steps" CASCADE;
  DROP TABLE "_fund_v" CASCADE;
  DROP TABLE "beyond" CASCADE;
  DROP TABLE "_beyond_v" CASCADE;
  DROP TABLE "careers_firms" CASCADE;
  DROP TABLE "careers_awards" CASCADE;
  DROP TABLE "careers" CASCADE;
  DROP TABLE "_careers_v_version_firms" CASCADE;
  DROP TABLE "_careers_v_version_awards" CASCADE;
  DROP TABLE "_careers_v" CASCADE;
  DROP TABLE "people_section" CASCADE;
  DROP TABLE "_people_section_v" CASCADE;
  DROP TABLE "contact" CASCADE;
  DROP TABLE "_contact_v" CASCADE;
  DROP TABLE "settings" CASCADE;
  DROP TYPE "public"."enum_programmes_status";
  DROP TYPE "public"."enum__programmes_v_version_status";
  DROP TYPE "public"."enum_events_status";
  DROP TYPE "public"."enum__events_v_version_status";
  DROP TYPE "public"."enum_people_group";
  DROP TYPE "public"."enum_people_status";
  DROP TYPE "public"."enum__people_v_version_group";
  DROP TYPE "public"."enum__people_v_version_status";
  DROP TYPE "public"."enum_users_role";
  DROP TYPE "public"."enum_hero_status";
  DROP TYPE "public"."enum__hero_v_version_status";
  DROP TYPE "public"."enum_about_status";
  DROP TYPE "public"."enum__about_v_version_status";
  DROP TYPE "public"."enum_what_we_do_status";
  DROP TYPE "public"."enum__what_we_do_v_version_status";
  DROP TYPE "public"."enum_fund_status";
  DROP TYPE "public"."enum__fund_v_version_status";
  DROP TYPE "public"."enum_beyond_status";
  DROP TYPE "public"."enum__beyond_v_version_status";
  DROP TYPE "public"."enum_careers_status";
  DROP TYPE "public"."enum__careers_v_version_status";
  DROP TYPE "public"."enum_people_section_status";
  DROP TYPE "public"."enum__people_section_v_version_status";
  DROP TYPE "public"."enum_contact_status";
  DROP TYPE "public"."enum__contact_v_version_status";`)
}
