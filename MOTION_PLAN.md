# Scroll motion plan
Section-by-section motion for the landing page, in the spirit of oryzo.ai and pear.no: pinned moments, large type moving at its own pace, masked reveals, panels that grow to full bleed, and a small number of scrubbed films. Their structure informs this plan; none of their copy or assets is reused.
## Principles
- **Scroll is the only timeline.** Nothing autoplays, nothing hijacks wheel or touch. Every motion is driven by document scroll position, so it is reversible and never gets ahead of the reader.
  
- **CSS first, JS second, generated video last.** Scroll-driven CSS animations (`animation-timeline: view()` and named view timelines) cover most of the page with no new assets. JavaScript is reserved for the film scrubber that already exists. Veo is reserved for a few ambient moments.
  
- **Real photographs anchor every film.** Any Veo generation starts from a real still, moves the camera slowly, contains no people and is reviewed frame by frame for warped windows, rooflines and signage.
  
- **Reduced motion is a full experience.** With `prefers-reduced-motion: reduce`, films are replaced by their poster, panels are static, and content is simply visible. Nothing depends on motion to be understood.
  
- **Progressive enhancement.** Section motion sits inside `@supports (animation-timeline: view())` with an IntersectionObserver reveal as the fallback. The pinned film's caption choreography has a JavaScript twin in `src/app/film/choreography.ts` with the same ranges, used wherever CSS scroll-driven animations are missing, which covers iPhones before iOS 26 and Firefox.
  
## Techniques used
| Technique | How | Cost |
| --- | --- | --- |
| Scrubbed film | Sticky section, scroll progress mapped to a frame index. Built in `src/app/film/`. | New assets per film |
| Panel bleed | A coloured section starts inset with rounded corners and grows to full width as it enters the viewport, via `clip-path: inset()` on a view timeline. | CSS only |
| Type parallax | Large headings translate a few pixels slower than the body copy across the section's `cover` range. | CSS only |
| Masked reveal | Cards, rows and portraits wipe in with `clip-path` and a short translate. Stagger comes from per-child `animation-range` offsets, not JavaScript. | CSS only |
| Image drift | Photographs inside fixed frames translate vertically as the frame crosses the viewport, scaled slightly so edges never show. | CSS only |
| Line draw | Section dividers scale in from the left as they enter. | CSS only |
| Disclosure motion | Programme rows open with an animated height via `::details-content` and `interpolate-size` where supported. | CSS only |
## Section plan
### 00 · Header
No motion. It stays a calm anchor above the film.
### 01 · Hero, campus film
Status: built as a WebGL scrubber (`src/app/film/`). Three clips over 380svh: the Veo façade push-in, the street-level entrance push (`entrance.mp4`, 120 frames), and the auditorium push (`talk.mp4`, 96 frames), all WebP in hd/sd tiers. Handoffs are a soft directional wipe and a zoom-through, blended in the fragment shader across a nine percent overlap. The reversed stand-in is gone; all three clips are real generations from real stills.

CSS additions, all keyed to a named view timeline on `.campus-sequence`:

- The scroll hint in the hero foot fades out over the first fifth of the journey.
  
- The top strap fades slightly and the headline block lifts and fades during the last third, so the copy is gone before the About section arrives.
  
- The gradient shade deepens toward the end so the transition into the paper background is not abrupt.
  

Follow-ups outside CSS:

- Done: frames are WebP in hd (1280 wide) and sd (768 wide) tiers, chosen once at mount from the viewport width. Source videos live in `source/video/`, outside `public`, and are not deployed.
  
- Optional Veo refinement: regenerate with first-and-last-frame control so the final frame is a still we choose, giving a clean hand-off into the About section.
  
### 02 · About, on the film

The About copy no longer has its own section. It rides on the pinned film as a second caption over the entrance clip, appearing once the wipe has finished (about 41 percent of the journey) and lifting out before the zoom-through (about 67 percent). Heading and label first, then the paragraph column and the four stats in sequence. The `#about` anchor is a zero-height marker placed at the scroll position where the block is fully visible. In reduced motion, or without scroll-driven animations, the same markup renders as a normal dark section after the hero.

### 03 · What we do, on the film

The whole programmes section rides on the third clip, the auditorium push: label, heading and tagline on the left, the programme accordion on the right. The accordion is exclusive, using the native `name` grouping on `details`, so opening one programme closes the others. It arrives after the zoom-through (about 72 percent) and stays until the film releases. The `#what` anchor is a marker at the position where the caption is fully visible. In reduced motion, or without scroll-driven animations, the same markup renders as a normal dark section after the hero.

### 04 · The investment fund
- **Panel bleed.** The wine section starts inset by about 4 percent on each side with soft corners and grows to full width as it enters.
  
- Heading parallax on the large three-line `h2`.
  
- The four process steps draw their top borders and reveal in sequence.
  
- Optional Veo moment (later): a very slow, dark, out-of-focus campus interior or textured abstract behind the copy, scrubbed at low intensity. Only if a suitable real still exists to seed it. Not required for the effect to work.
  
### 05 · Beyond the classroom, events
- Cards reveal in sequence with a masked wipe.
  
- Image drift inside each frame, about 8 percent of travel, scaled to 1.12 so no edges show. The existing hover zoom uses the separate `scale` property so the two do not fight.
  
### 06 · Careers and alumni
- Heading parallax.
  
- Firm names reveal in sequence with the divider drawing beneath them. No marquee; four names is too few for a ticker to feel earned.
  
- Recognition line fades in last.
  
### 07 · The people
- Portraits wipe in from the bottom, staggered.
  
- Gentle image drift inside each portrait frame; existing grayscale-to-colour hover stays.
  
- Wider board disclosure gets the same `::details-content` height animation as the programmes.
  
### 08 · Your next move, contact
- **Panel bleed**, mirroring the fund section, so the page closes the way its centre opened.
  
- Heading parallax, then the email line reveals with its top border drawing.
  
### Footer
No motion.
## Veo 3.1 guidance for the ambient moments
```mermaid
flowchart LR
  A[Real still from PPTX or new photo] --> B[Flow / Veo 3.1 image-to-video<br/>first frame = still, optional last frame]
  B --> C[Review every frame:<br/>windows, rooflines, signage, people]
  C -->|warping| B
  C -->|approved| D[Trim to 6–8 s, mute, 1080p]
  D --> E[Frames as WebP/AVIF<br/>or keyframe-dense MP4]
  E --> F[Scrubbed by scroll<br/>poster + reduced-motion fallback]
```

- One generation per moment. Do not chain clips to make a longer journey; the seams and slow geometry drift show.
  
- Prompt for slow, steady camera motion, fixed lighting, no people, no text.
  
- Never animate portraits or event photographs with Veo.
  
- If a long continuous campus shot is wanted, film it for real (gimbal or drone, clear day, 30 seconds) and scrub that instead.
  
## Build order
1. CSS-only motion for sections 01 to 08 and the hero copy choreography. No new assets.
  
2. Done: WebP frame tiers for both clips; sources moved out of `public`.
  
3. Decide on the optional fund ambient moment after seeing the CSS pass in context.
4. Smoother handovers: generate one departing clip per junction still in `source/junctions/` (instructions in its README), run `scripts/extract-frames.sh` on each result, and add the printed entry to the clip manifest. Match cuts replace the current wipe and zoom-through where the joins are exact; the transitions remain available for the rest.
