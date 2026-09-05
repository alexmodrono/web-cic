# Comillas Investment Club

Next.js App Router, TypeScript, responsive CSS and static export.

## Development

npm install
npm run dev

## Validation and deployment

npm run lint
npm run build

The production static site is generated in `out/`. It can be hosted by a static web server or deployed through Sites. Next image assets are served locally. Google Fonts enhances typography; system font fallbacks work when unavailable.

Page content: `src/app/page.tsx`. Design tokens, layout and motion: `src/app/globals.css`. Source assets: `public/images/`. Editorial decisions and future campus sequence guidance: `CONTENT_NOTES.md`.

The public landing page includes responsive navigation, native expandable programme and board details, contact email links, and external social links. There is no CMS, account system, application backend or generated campus video in this version.
