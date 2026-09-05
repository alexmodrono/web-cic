# Editorial sources and publication notes

Source materials: supplied 21 July 2025 fundraising PDF and PPTX, supplied board screenshot, both supplied video references, and the existing website.

- Membership: 1,300+ members, 20 analysts, 10 associates and founding year 2019 come from the board screenshot. These supersede the older deck's July 2025 membership figures.
- Programmes, investment research process, sectors, events, awards, alumni destinations and the 2025–2026 presidency come from the deck. Historical events and board roster are dated rather than presented as current appointments.
- General contact email comes from the existing website. Social destinations appear in the deck and/or existing website.
- Campus, crest, event photos and presidency portraits are extracted from the supplied PPTX. No generated campus or invented portraits are used.
- Fund AUM and the claimed second-largest European ranking require confirmation. The deck describes a proposed fund, so the public text uses 'initiative' and does not imply verified operational scale.
- Proposed Azvalor exclusivity, proposed allocation weights, dividend uses, personal contact details, draft acquisition text and internal editorial instructions are not public club facts. They are excluded.
- Careers uses supported mentoring, preparation and alumni information. No live job listings, applications or placement guarantees are invented.
- The screenshot's visitor/editor note is recorded as a possible subsequent CMS requirement, not authorization to create an unsecured administration system. This deliverable is the requested public landing page; content is maintained in src/app/page.tsx.

# Campus motion handoff

The hero uses the real campus photograph with a progressive CSS scroll animation and a reduced-motion fallback. To replace it with a cinematic sequence, capture matching photographs along a continuous camera path, preserving exposure and lighting. Export an approved interpolated sequence as a web-optimised muted video with the current photo retained as a poster/fallback. Generated interpolation may warp architecture; review windows, rooflines and signage. This effect is video-based, not a navigable 3D model. A true free-viewpoint experience requires reconstruction or a 3D asset.

References: https://oryzo.ai/ and https://pear.no/ plus the supplied screen recordings informed large typography, visual storytelling and motion restraint. Their copy and assets are not reused.

## Campus film integration

The supplied Fast generation (Camera_pushing_toward_university…, 5 September 2026) now provides the opening film. The first six seconds are encoded as a silent H.264 file with frequent keyframes for seeking. A sticky hero maps normal document scroll progress to video time. No wheel/touch interception or autoplay is used. The first frame is the matching poster and image fallback. Reduced-motion users do not load the video and receive a normal-height static hero. Mobile uses a shorter scroll journey. This supersedes the original CSS-only campus motion description above.
