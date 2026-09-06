# Editorial sources and publication notes

Source materials: supplied 21 July 2025 fundraising PDF and PPTX, supplied board screenshot, both supplied video references, and the existing website.

- Membership: 1,300+ members, 20 analysts, 10 associates and founding year 2019 come from the board screenshot. These supersede the older deck's July 2025 membership figures.
- Programmes, investment research process, sectors, events, awards, alumni destinations and the 2025–2026 presidency come from the deck. Historical events and board roster are dated rather than presented as current appointments.
- General contact email comes from the existing website. Social destinations appear in the deck and/or existing website.
- Campus, crest and event photos are extracted from the supplied PPTX. No generated campus or invented portraits are used.
- Board roster and portraits (10 people) were scraped on 6 September 2026 from the team page of the club's previous website (the Payload-based site in git.sureservice.es/amodrono/comillas-investment-club-website, served from its container). Names, roles, studies, occupations, LinkedIn links and photos are stored in `source/people/` and loaded by the seed. That roster supersedes the deck's presidency and board list, with three names from the deck re-added at the club's request (Salma El Hammoud, Alfonso Guzmán de Lázaro, Juan Pablo de la Guardia) as Board Members without portraits; the page shows their initials until a photo is uploaded. Three portraits (Claudia Montero Meléndez, Lola García-Guzmán Ruiz, Nicolás Ruiz Boyra) are only 200×200 on the source site; replace them in the admin before showing them large.
- Fund AUM and the claimed second-largest European ranking require confirmation. The deck describes a proposed fund, so the public text uses 'initiative' and does not imply verified operational scale.
- Proposed Azvalor exclusivity, proposed allocation weights, dividend uses, personal contact details, draft acquisition text and internal editorial instructions are not public club facts. They are excluded.
- Careers uses supported mentoring, preparation and alumni information. No live job listings, applications or placement guarantees are invented.
- The screenshot's visitor/editor note is recorded as a possible subsequent CMS requirement, not authorization to create an unsecured administration system. Content is now maintained in Payload CMS at /admin with admin, editor and contributor roles; see CMS.md. The page markup lives in src/app/(site)/Landing.tsx and reads from Payload in src/app/(site)/page.tsx.

# Campus motion handoff

The hero uses the real campus photograph with a progressive CSS scroll animation and a reduced-motion fallback. To replace it with a cinematic sequence, capture matching photographs along a continuous camera path, preserving exposure and lighting. Export an approved interpolated sequence as a web-optimised muted video with the current photo retained as a poster/fallback. Generated interpolation may warp architecture; review windows, rooflines and signage. This effect is video-based, not a navigable 3D model. A true free-viewpoint experience requires reconstruction or a 3D asset.

References: https://oryzo.ai/ and https://pear.no/ plus the supplied screen recordings informed large typography, visual storytelling and motion restraint. Their copy and assets are not reused.

## Campus film integration

The supplied Fast generation (Camera_pushing_toward_university…, 5 September 2026) now provides the opening film. The first six seconds were originally encoded as a silent H.264 file for seeking; that file is now a source asset only. A sticky hero maps normal document scroll progress to video time. No wheel/touch interception or autoplay is used. The first frame is the matching poster and image fallback. Reduced-motion users do not load the video and receive a normal-height static hero. Mobile uses a shorter scroll journey. This supersedes the original CSS-only campus motion description above.

## WebGL scrubber (5 September 2026)

The hero film is now composited on a WebGL2 canvas (`src/app/film/`). Clips are frame sequences listed in `clips.ts` with a weight, an optional reverse flag, an in-shader drift for stills, and the transition used to arrive from the previous clip (soft wipe or zoom-through). Neighbouring clips overlap by nine percent of the journey and the shader blends them across that overlap, so every transition scrubs backwards exactly. One grade is applied to all clips. Source videos live in `source/video/` (outside `public`, so they are never deployed). Frames are extracted with ffmpeg to PNG and encoded with cwebp into hd (1280 wide, desktops) and sd (768 wide, viewports up to 820px) tiers. The opening clip is `campus.mp4` at 16 fps (96 frames under `public/campus-frames/`); the second is the supplied `entrance.mp4`, a street-level push to the gate, at 12 fps (120 frames under `public/entrance-frames/`); the third is the supplied `talk.mp4`, a push into the auditorium during a panel, at 12 fps (96 frames under `public/talk-frames/`). The talk generation carries a "G. Montes" photographer watermark in the lower right and garbled on-screen text; confirm the credit and consider cropping or a credit line before publication. The About and What-we-do copy ride on clips two and three as captions; the programme accordion is inside the What-we-do caption and is exclusive (one programme open at a time). The third clip is a stand-in, the opening move played in reverse, to be replaced by a departing clip generated from a real junction still. Without WebGL2 or with reduced motion the canvas is hidden and the poster photograph remains.

## Content management (6 September 2026)

Payload CMS 3.88 is embedded in the Next.js app. Accounts are created by admins only, with three roles (admin, editor, contributor); contributors can save drafts but not publish. Copy, programmes, events, board members, images and site settings are edited at /admin; every published change revalidates the page. Field limits enforce the caption lengths that fit over the film. Local development uses a SQLite file; production uses Postgres and Vercel Blob. The static export is replaced by a server build. Setup and editor guidance are in CMS.md.

## Alumni logo slider (6 September 2026)

The careers section shows a continuously scrolling slider of destination logos, edited under Page sections → Careers and alumni → Firms in the admin (name, SVG logo, optional link). Logos render in one tone and in colour on hover; with reduced motion the slider becomes a static wrapped row. Source files are kept in `source/logos/`. Eleven wordmarks were taken from Wikimedia Commons, each filed there as public domain (simple text or geometry below the threshold of originality): J.P. Morgan, BlackRock, Blackstone, Goldman Sachs, Acciona, McKinsey & Company, Silver Lake, BBVA, Santander, Harvard University and MIT. The HappyRobot wordmark was extracted from happyrobot.ai. All remain trademarks of their owners; their use here signals alumni destinations, not endorsement, and each firm's brand guidelines apply. The exact Commons file names are recorded in `source/logos/sources.json`.

## Staging and film tooling (6 September 2026)

A staging stack (port 1339, `staging` branch, database `cic_staging`, noindex) mirrors production for previews. `scripts/extract-frames.sh` converts a finished clip into the hd/sd WebP tiers, and `source/junctions/` holds the exact stills to seed departing clips in Flow so handovers become match cuts.
