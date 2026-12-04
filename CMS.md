# Editing the website

The website is edited at **/admin** on the live site. Sign in with the email and password an admin gave you. Nothing here needs technical knowledge.

## Roles

| Role | Can do |
| --- | --- |
| Admin | Everything below, plus invite and remove people, change roles, and edit Site settings (contact email, social links, WhatsApp link, footer, search text) and the Legal pages. |
| Editor | Edit and publish every page section, programme, event and profile, and manage Companies & universities. Upload images. |
| Contributor | Edit and save drafts of programmes, events and profiles, and upload images for them. An editor or admin publishes them. Page sections, Companies & universities and Administration are read-only. |

There is no public sign-up. An admin creates an account under **Administration → Users**, and the person signs in with the password they were given and changes it under their profile. When the board changes, the outgoing admin promotes the new one and demotes themselves.

## Where things live

- **Page sections** (left menu): one entry per part of the homepage, numbered in page order: 1. Hero, 2. The club, 3. What we do, 4. The investment fund, 5. Our history, 6. Upcoming events, 7. The people, 8. Careers and alumni, 9. Your next move. Every heading, paragraph, label and link text on the homepage is edited there; the lists inside sections (programmes, events, profiles, logos) come from **Content**. Small labels that start empty (such as the line above the programmes heading) fill themselves in automatically until you type one. **Events page intro** holds the lead line of the Events page.
- **Footer**: the tagline, location, email, the three column headings, the short invitation and the legal line are edited in **Administration → Site settings** (admins only). **Social links** there is a list: add a row per account, choose the platform (LinkedIn, Instagram, X, YouTube, TikTok, Facebook, Threads, Spotify, or Other with a name such as Substack), paste its full `https://` link, and drag rows to set the order of the footer icons. Other links show a globe icon. An empty list hides the icons. On the homepage the contact section leads straight into the footer, which carries the email address and social links. **Administration → Legal pages** holds the legal notice and privacy policy: each page, and its link in the footer's cream base, appears only once its text is filled in. Separate paragraphs with a blank line and start a line with `## ` for a heading. Have the board approve the wording before publishing. Site settings also holds the footer's **address** and **map link** (the address opens Google Maps by default), the **Write to us** form's heading, text and topics (each topic has a label and the subject line of the drafted email; leave the list empty for the standard topics), and the **WhatsApp invite link**. The form only opens the visitor's own mail app with a drafted email; nothing is sent to or stored by the site. The WhatsApp card, with a QR code on larger screens and a button on phones, appears once the link is filled in. Anyone can join a group through a published link, and every group member can see the others' phone numbers, so prefer a WhatsApp channel or a community announcements group. The page links in the footer follow the site's pages. The campus illustration is `public/images/campus-illustration.svg`, prepared from `source/illustrations/campus.svg` with `node scripts/prepare-campus-illustration.mjs`.
- **Content**: lists that come in rows. Programmes, Events, Members & alumni, Companies & universities, Media. Drag rows to reorder them. Each profile has a profile type (board or alumni), name, position, studies, previous companies, LinkedIn link, portrait and a Destacado checkbox. Write exchange universities into the studies line, for example *BBA ’28 · Wharton / SMU*. Previous companies are chosen from **Companies & universities**, a single logo library: add a company there once (name, type, logo and optional website), then pick it on any profile, or, as an editor, create it straight from the profile's picker. University entries in the library are for the alumni logo slider. Drag the chosen entries to set their order. Editing a logo in the library updates every profile that uses it, and deleting an entry removes it from them. The alumni logo slider under Careers picks from the same library. Entries without a logo show their name on profiles and are left out of the slider. Someone without a portrait shows their initials. Major / studies and previous companies appear on the dedicated Members page.
- **Administration**: Users, Site settings and Legal pages. Admins only.

## Drafts and publishing

Every section and every row has **Save draft** and **Publish**. A draft is only visible inside the admin. Publishing puts it on the site within a few seconds. Every publish is kept as a version, so a mistaken edit can be restored from the **Versions** tab.

## Length limits

The club text sits on top of the campus film. The ways to join (Membership, Analyst Programme, Associate Programme) sit over the auditorium film on desktop, side by side, and follow the footage on compact screens. The heading, introduction and button label are edited under What we do; the rows are edited under Content → Programmes. Each row has a title, who it is for, one sentence on what members do and the selection steps, one per line, which the site joins with arrows. The fields refuse text longer than their limit, and the limit is written under each field. Headings have an upright part and an italic last line; press Enter in the upright part to break the line where you want it.

## Logos in the careers slider

Under **Page sections → 8. Careers and alumni → Firms**, choose entries from **Content → Companies & universities**, where each has a name, a logo and an optional website link. Drag them to reorder. Upload SVG logos where you can; PNGs work but blur on large screens. Logos are shown in a single dark tone and appear in colour when hovered, so the file's own colours do not matter. Keep the list to firms and universities where alumni have actually gone.

The landing page's full-width careers section also previews up to four alumni in smaller portrait cards. Alumni marked **Destacado** come first; remaining places use other alumni in profile order. Their company names are matched to the **Firms** rows to display the uploaded logos in their original colours. Use the same company name in both places. A company without an uploaded logo displays its name.

The **Awards** rows in the same section appear on the separate **History** page (`/history`), with a recognition count in the homepage preview. Keep a year at the end, for example `Best ICADE Business Club, 2025`, or `2nd place · Sora Capital Stock Pitch, 2024`. All awards are shown in the history archive’s recognition list, with their existing year and placing separated for readability. Rows without a trailing year remain visible without an invented date. An empty list hides awards. These club records are separate from the presentation, which contains no awards.

## Images

Upload under **Content → Media** or straight from an event or person. Event photographs should be landscape and around 1400px wide. Portraits should be at least 800px tall. The site sends each visitor a copy resized for their screen, so there is no need to shrink photographs first; anything larger than 2400px is scaled down on upload. Always fill in the description; it is read aloud by screen readers.

---

# For the person maintaining the site

## Local development

```bash
cp .env.example .env      # then set PAYLOAD_SECRET to any long random string
npm install
npm run seed              # loads the original copy and images into a local SQLite file at payload/data.db
npm run dev               # site at http://localhost:3000, admin at http://localhost:3000/admin
```

The first visit to `/admin` asks you to create the first account. That account becomes the admin regardless of the role chosen.

## Production

The production site is [cic.amodrono.com](https://cic.amodrono.com). Docker runs Next.js and Payload on SureServer. Cloudflare serves HTTPS and caches eligible static assets.

**How a deploy happens.** Every push to `main` runs `.gitea/workflows/deploy.yml`. The first job builds the Docker image from a clean checkout and pushes it to Gitea's container registry, tagged with the commit and as `latest`. The second job runs on the host and, in `~/cic-deploy`, pulls that image, recreates the `cic-web` container and prunes old images. The server never builds anything and holds no copy of the code.

**Secrets in Gitea.** The repository has two Action secrets, `REGISTRY_USER` and `REGISTRY_TOKEN`, a personal access token limited to the package scope, used to push and pull the image. If the token is revoked, create a new one under your Gitea settings, Applications, with `write:package`, and update the secret.

**What lives on the server.** `~/cic-deploy/docker-compose.yml` and `backup.sh` (copies of the files in `deploy/`), plus `~/cic-deploy/.env` with `PAYLOAD_SECRET`, `DATABASE_URL` and `SITE_URL`. Uploaded images are on the Docker volume `cic_media`; resized copies that Next.js generates for visitors are kept on `cic_image_cache` (safe to delete; they are regenerated on demand). CI does not copy the compose file, so copy `deploy/docker-compose.yml` to the server by hand when it changes. The database is `cic` in the shared Postgres container, owned by the `cic` role.

**Data safety.** The container starts by applying pending Payload migrations and never pushes schema. A cron job at 03:15 dumps the database and archives the media volume to `~/backups/cic`, keeping thirty days. To restore: `gunzip -c db-DATE.sql.gz | docker exec -i shared-postgres psql -U admin -d cic` and untar the media archive into the volume.

**Rolling back.** Every image is tagged with its commit. On the server: `docker compose pull` is not needed; run `docker compose up -d` after setting the image tag in the compose file to the previous commit, or push a revert to `main`.

**After a fresh deploy with an empty database.** Run the seed once inside the container to load the copy and images: `docker compose exec cic-web npm run seed`. Then open `/admin` and create the first account, which becomes the admin.

**Staging.** A second stack runs at http://91.134.56.104:1339 from the `staging` branch, with its own database (`cic_staging`), media volume and admin accounts, and tells search engines not to index it. To preview a change before it goes live, push it to `staging` (for example `git push origin main:staging`), check it there, then merge to `main`. Content edited in the staging admin stays in staging; it is a rehearsal space, not a source. Its folder on the server is `~/cic-staging`.

**Production domain.** The proxied `cic` DNS record in Cloudflare points to the `cic-sureserver` tunnel. Its public hostname routes to `http://cic-web:3000` on the production Compose network. Port 1338 is bound to loopback for checks from SureServer. Payload uses `SITE_URL=https://cic.amodrono.com` for its admin origin and the site uses it for canonical and sitemap URLs.

The `cic-tunnel` service reads `TUNNEL_TOKEN` from `~/cic-deploy/.env.cloudflared` (mode 600). When replacing the server or rotating the credential, use the connector token for the existing tunnel and recreate `cic-tunnel` with Docker Compose. On SureServer, use the system Docker socket (`docker -H unix:///var/run/docker.sock compose` from `~/cic-deploy`).

## Changing the schema

Collections live in `src/payload/collections`, sections in `src/payload/globals`, roles in `src/payload/access.ts`. After a change run `npm run generate:types`, then create a migration against a Postgres database (local development uses SQLite in push mode and needs none). The simplest way is an SSH tunnel to the server's Postgres:

```bash
ssh -f -N -L 15433:127.0.0.1:5433 sureserver
DATABASE_URL=postgres://cic:<password>@127.0.0.1:15433/cic npm run migrate:create -- --name describe-the-change
```

Commit the new files under `src/migrations`. The container applies them on its next start.

## Landing page, members and events

The landing page keeps the campus film, programme panel, fund, careers and contact sections. Navigation links About, Programmes, Fund and Contact to their homepage sections; Members and Events open dedicated pages. The old section anchors remain available. Numbered section subtitles are no longer displayed; their saved CMS fields are retained for compatibility.

**Members (`/members`)** shows published profiles in the executive board and alumni sections. Each section displays its highlighted profiles first, with larger portraits, followed by the remaining profiles. Check **Destacado** to highlight a board member or alumnus; uncheck it to return them to their regular grid. Each profile appears only once in the directory. The editor order is kept within each group. The homepage previews up to two highlighted board members, four other board members and two highlighted alumni, with links to the full directory. Alumni never appear in the executive board showcase.

To add a member, open **Content → Members & alumni → Create new**, enter **Name**, **Position**, **Major / studies**, add rows under **Previous companies**, and fill in **LinkedIn link** and **Photo** when available. Choose their **Profile type**, set **Destacado** if desired, and publish. Companies remain separate editable rows in Payload and display inline on the website, separated by middle dots and wrapping naturally on phones. Existing company text is automatically presented as editable company rows; deleting all rows also clears the old value.

To add an alumnus, open **Content → Members & alumni → Create new**, choose **Profile type → Alumni**, fill in their name, studies (including graduation year if known), companies, portrait and optional LinkedIn link, then publish. Check **Destacado** to place them in **Featured alumni** on the Members page and make them eligible for the homepage showcase. The homepage shows the first two highlighted alumni in the editor order; all highlighted alumni appear in the directory. Saving a draft does not add a public profile. Existing alumni can be highlighted by editing the same checkbox. If no alumni are highlighted, the homepage keeps the directory link without an empty showcase.

To add an event, open **Content → Events → Create new**, enter **Title**, **Brief description**, **Event date**, **LinkedIn link** and **Picture**, then publish. Category and archive year are optional. The LinkedIn link appears on the event card when provided. No upcoming/past toggle is needed.

**Events (`/events`)** shows upcoming events first, ordered soonest first, then All events with upcoming, past, year-only and undated entries. All events is ordered newest first, with undated entries last. A confirmed Date controls the calendar and whether an event is upcoming (including today, in Madrid time). Set Year when an exact date is unknown; Date takes precedence when both are filled. Undated events never appear as upcoming. The calendar dots mark confirmed event dates; selecting a day filters All events, while upcoming events remain visible. Clear the filter to return to the complete history. The arrows browse months; Today returns to the current month and clears the filter.

The homepage shows the next three confirmed upcoming events, with a link to the full events page. When none are scheduled, it displays a message that dates will be announced soon. Publishing changes in Payload refreshes the homepage and both dedicated pages. No separate copy of an event or member is needed.

The **2026–27 presentation** supplies the 13-person board and eight alumni profiles, including education, company names and missing portraits. Existing profile links and higher-resolution portraits are retained. Previous board members absent from the new roster remain in Payload as drafts; they are not automatically labelled alumni. New co-president profiles start with Destacado checked; existing editor choices are preserved.

**Page sections → The club → Membership history** controls the bar chart on the **History** page (`/history`) and the homepage preview (`/#history`). Keep entries in chronological order. Both use the Evil Charts ECharts bar component, with a zero baseline and separate bars for each snapshot. The full chart labels the totals; hover or tap shows the change in members from the previous snapshot. An expandable, keyboard-accessible table preserves every count and comparison, including when JavaScript is unavailable. The charts are static (no entrance animation). The presentation records 15 members in 2019 and 1,417 in September 2026, with separate 2026 and September 2026 snapshots. These are editorial totals, not a count of public profiles or investment returns.

The History archive has three editorial chapters: the founding and early growth (2019–23), competitions and industry events (2024–25), and the fund and community in the 2026–27 presentation. The chapter copy is maintained in `src/app/(site)/ClubHistory.tsx`, while counts and the recognition list remain CMS-driven. The founding account comes from slide 4; the fund overview comes from slides 5, 8 and 9 and does not imply a launch date. Event details come from the existing club records in `src/seed.ts`. Photographs are existing club assets and are captioned as archive material without assigning an unconfirmed date.

Three event announcements have been imported. Juan Flames / BME has a confirmed date of **28 September 2026**. The banking series has only **September 2026** and McKinsey × CIC only **October 2026**. Their month is in the category and description; their exact dates remain empty. They appear under All events until an editor supplies an exact date, at which point the upcoming logic and calendar apply automatically. Missing individual LinkedIn URLs remain blank. Higher-resolution versions of the presentation’s small portraits can be uploaded later.

The September and October migrations add the new fields and convert saved company names and social links to their new storage formats. Normal deployments preserve saved editorial content; they do not import the presentation. Migrations already recorded in the database are skipped on subsequent deployments. Source notes and extracted assets are in `source/presentation-2026/`. Fresh installations receive the presentation content from `npm run seed`. The explicit `npm run content:update` command deliberately reapplies the presentation’s editorial text and roster fields, overwriting matching records and publishing them; do not run it to deploy code or preserve admin edits. Prior text remains in Payload Versions. Schema rollbacks can remove fields, versions and content; use a database backup to recover those values.

The social links migration (`20261006_131927_social_links`) moves the saved LinkedIn and Instagram addresses into the new **Social links** list, so the footer keeps its icons. Rolling it back restores the first LinkedIn and Instagram rows; rows for other platforms are dropped.

**The campus film** is drawn from still frames in `public/film/<clip>.<hash>/`, in four sizes: `hd` (1920 wide, for large and high-density screens), `md` (1280 wide), `pt` (a centred 3:4 slice at full height, for portrait phones and tablets, which only show the middle of the frame) and `lo` (a 480px preview). The film picks the size from the pixels it covers on screen. On a new visit it loads sharp frames coarse to fine, every 8th frame first, and shows the nearest sharp frame it has, so the first scroll stays sharp and only moves at a lower frame rate until the gaps fill; previews appear only before any sharp frame is near. Visitors who turned on data saving get `md` at most.

`scripts/extract-frames.sh source/video/<clip>.mp4 <name> [fps]` produces every size and prints the line for `src/app/film/clips.ts`. Each folder name carries a hash of the footage and settings, so Cloudflare and browsers keep frames for a year, and new footage always gets a new address. Export clips at 1080p or larger: the campus clip's source is 720p, so it has no `hd` size and is the softest of the three on large screens until a 1080p export (for example from Veo at 1080p) replaces `source/video/campus.mp4`. Then rerun the script for it with fps 16, update its line in `clips.ts`, and replace `public/images/campus-poster.jpg` with a 1920px still of its first frame.
