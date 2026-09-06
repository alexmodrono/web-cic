# Editing the website

The landing page is edited at **/admin** on the live site. Sign in with the email and password an admin gave you. Nothing here needs technical knowledge.

## Roles

| Role | Can do |
| --- | --- |
| Admin | Everything below, plus invite and remove people, change roles, and edit Site settings (contact email, social links, footer, search text). |
| Editor | Edit and publish every section, programme, event and board member. Upload images. |
| Contributor | Edit and save drafts of programmes, events and board members. An editor or admin publishes them. |

There is no public sign-up. An admin creates an account under **Administration → Users**, and the person signs in with the password they were given and changes it under their profile. When the board changes, the outgoing admin promotes the new one and demotes themselves.

## Where things live

- **Page sections** (left menu): one entry per part of the page, in page order. Hero, The club, What we do, The investment fund, Beyond the classroom, Careers and alumni, The people, Your next move.
- **Content**: lists that come in rows. Programmes, Events, People, Media. Drag rows to reorder them. A person has a name, role, group (presidency in the large row, executive board in the grid below it), portrait, studies, occupations and a LinkedIn link. Someone without a portrait shows their initials. Studies and occupations are stored for future use and not shown on the page yet.
- **Administration**: Users and Site settings. Admins only.

## Drafts and publishing

Every section and every row has **Save draft** and **Publish**. A draft is only visible inside the admin. Publishing puts it on the site within a few seconds. Every publish is kept as a version, so a mistaken edit can be restored from the **Versions** tab.

## Length limits

The club text and the programme list sit on top of the campus film and must fit one phone screen. The fields refuse text longer than their limit, and the limit is written under each field. Headings have an upright part and an italic last line; press Enter in the upright part to break the line where you want it.

## Logos in the careers slider

Under **Page sections → 6. Careers and alumni → Firms**, each row is a name, a logo and an optional website link. Drag rows to reorder. Upload SVG logos where you can; PNGs work but blur on large screens. Logos are shown in a single dark tone and appear in colour when hovered, so the file's own colours do not matter. Keep the list to firms and universities where alumni have actually gone.

## Images

Upload under **Content → Media** or straight from an event or person. Event photographs should be landscape and around 1400px wide. Portraits should be at least 800px tall. Always fill in the description; it is read aloud by screen readers.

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

The site is served from the club's server at http://91.134.56.104:1338 by Docker, and deployed automatically from this repository.

**How a deploy happens.** Every push to `main` runs `.gitea/workflows/deploy.yml`. The first job builds the Docker image from a clean checkout and pushes it to Gitea's container registry, tagged with the commit and as `latest`. The second job runs on the host and, in `~/cic-deploy`, pulls that image, recreates the `cic-web` container and prunes old images. The server never builds anything and holds no copy of the code.

**Secrets in Gitea.** The repository has two Action secrets, `REGISTRY_USER` and `REGISTRY_TOKEN`, a personal access token limited to the package scope, used to push and pull the image. If the token is revoked, create a new one under your Gitea settings, Applications, with `write:package`, and update the secret.

**What lives on the server.** `~/cic-deploy/docker-compose.yml` and `backup.sh` (copies of the files in `deploy/`), plus `~/cic-deploy/.env` with `PAYLOAD_SECRET`, `DATABASE_URL` and `SITE_URL`. Uploaded images are on the Docker volume `cic_media`. The database is `cic` in the shared Postgres container, owned by the `cic` role.

**Data safety.** The container starts by applying pending Payload migrations and never pushes schema. A cron job at 03:15 dumps the database and archives the media volume to `~/backups/cic`, keeping thirty days. To restore: `gunzip -c db-DATE.sql.gz | docker exec -i shared-postgres psql -U admin -d cic` and untar the media archive into the volume.

**Rolling back.** Every image is tagged with its commit. On the server: `docker compose pull` is not needed; run `docker compose up -d` after setting the image tag in the compose file to the previous commit, or push a revert to `main`.

**After a fresh deploy with an empty database.** Run the seed once inside the container to load the copy and images: `docker compose exec cic-web npm run seed`. Then open `/admin` and create the first account, which becomes the admin.

**Staging.** A second stack runs at http://91.134.56.104:1339 from the `staging` branch, with its own database (`cic_staging`), media volume and admin accounts, and tells search engines not to index it. To preview a change before it goes live, push it to `staging` (for example `git push origin main:staging`), check it there, then merge to `main`. Content edited in the staging admin stays in staging; it is a rehearsal space, not a source. Its folder on the server is `~/cic-staging`.

**Moving to a domain later.** Set `SITE_URL` to the new HTTPS origin in `~/cic-deploy/.env`, put Caddy or nginx in front of port 1338 with TLS, and restart the container. With an HTTPS origin Payload also turns on its CSRF allowlist for the admin cookie; over plain HTTP that allowlist is deliberately left off because browsers cannot satisfy it.

## Changing the schema

Collections live in `src/payload/collections`, sections in `src/payload/globals`, roles in `src/payload/access.ts`. After a change run `npm run generate:types`, then create a migration against a Postgres database (local development uses SQLite in push mode and needs none). The simplest way is an SSH tunnel to the server's Postgres:

```bash
ssh -f -N -L 15433:127.0.0.1:5433 sureserver
DATABASE_URL=postgres://cic:<password>@127.0.0.1:15433/cic npm run migrate:create -- --name describe-the-change
```

Commit the new files under `src/migrations`. The container applies them on its next start.
