// Clip manifest and scroll layout for the hero film.
// Progress runs 0..1 across the pinned journey. Neighbouring clips overlap by OVERLAP,
// and the handover happens inside that overlap, driven by the incoming clip's transition.

export type Transition = 'wipe' | 'zoom';

/** Frame size tier: hd for desktops, sd for phones, lo a 320px preview loaded first so the film always moves. */
export type Tier = 'hd' | 'sd' | 'lo';

export type Clip = {
  id: string;
  /** URL of a zero-based frame at a size tier. A still is a clip with count 1. */
  frame: (index: number, tier: Tier) => string;
  count: number;
  /** Play last to first. Free when scrubbing; turns a departing camera move into an arriving one. */
  reverse?: boolean;
  /** Relative share of the journey. Default 1. */
  weight?: number;
  /** In-shader push: zoom at the start and end of the clip's range. Mostly for stills. */
  drift?: [number, number];
  /** How the previous clip hands over to this one. Ignored on the first clip. */
  transition?: Transition;
  /** Share of the whole journey spent handing over into this clip. Default OVERLAP. */
  overlap?: number;
};

export type Segment = { clip: Clip; start: number; end: number };

export type Part = { segment: number; frame: number; local: number };

export type Sample = { a: Part; b: Part | null; progress: number };

/** Default share of the whole journey spent inside each handover. Short reads as a cut, not a cohabitation. */
export const OVERLAP = 0.05;

const pad = (index: number) => String(index + 1).padStart(3, '0');
const campusFrame = (index: number, tier: Tier) => `/campus-frames/${tier}/frame-${pad(index)}.webp`;
const entranceFrame = (index: number, tier: Tier) => `/entrance-frames/${tier}/frame-${pad(index)}.webp`;
const talkFrame = (index: number, tier: Tier) => `/talk-frames/${tier}/frame-${pad(index)}.webp`;

export const clips: Clip[] = [
  // Aerial push toward the façade. 6 s at 16 fps, two sizes.
  { id: 'facade-push', frame: campusFrame, count: 96, weight: 1.15 },
  // Street-level push across the road to the entrance gate. 10 s at 12 fps, two sizes.
  { id: 'entrance-push', frame: entranceFrame, count: 120, weight: 1.2, transition: 'wipe' },
  // Slow push into the auditorium during a panel. 8 s at 12 fps, two sizes.
  { id: 'talk-push', frame: talkFrame, count: 96, weight: 1.1, transition: 'zoom' },
];

export function layout(list: Clip[], overlap = OVERLAP): Segment[] {
  const weights = list.map((clip) => clip.weight ?? 1);
  const overlaps = list.map((clip, index) => (index === 0 ? 0 : clip.overlap ?? overlap));
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  const scale = (1 + overlaps.reduce((sum, value) => sum + value, 0)) / total;
  let cursor = 0;
  return list.map((clip, index) => {
    const start = cursor;
    const end = index === list.length - 1 ? 1 : start + weights[index] * scale;
    cursor = end - (overlaps[index + 1] ?? 0);
    return { clip, start, end };
  });
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

export function frameAt(segment: Segment, progress: number): Part['frame'] {
  const local = clamp01((progress - segment.start) / (segment.end - segment.start));
  const index = Math.round(local * (segment.clip.count - 1));
  return segment.clip.reverse ? segment.clip.count - 1 - index : index;
}

function part(segments: Segment[], index: number, progress: number): Part {
  const segment = segments[index];
  return { segment: index, frame: frameAt(segment, progress), local: clamp01((progress - segment.start) / (segment.end - segment.start)) };
}

/** Which clip(s) are on screen at this progress, and how far the handover has gone. */
export function sample(segments: Segment[], progress: number): Sample {
  // The newest segment already started; if the one before it has not ended, we are in their overlap.
  let latest = 0;
  for (let i = 0; i < segments.length; i++) if (progress >= segments[i].start) latest = i;
  const previous = segments[latest - 1];
  if (previous && progress <= previous.end) {
    const span = previous.end - segments[latest].start;
    return { a: part(segments, latest - 1, progress), b: part(segments, latest, progress), progress: span > 0 ? (progress - segments[latest].start) / span : 1 };
  }
  return { a: part(segments, latest, progress), b: null, progress: 0 };
}

/** Zoom applied to a clip at a local position, from its drift setting. */
export function driftAt(clip: Clip, local: number): number {
  if (!clip.drift) return 1;
  const [from, to] = clip.drift;
  return from + (to - from) * local;
}

/** Frame indices of a clip in the order the reader meets them while scrolling forward. */
export function scrollOrder(clip: Clip, step: number): number {
  return clip.reverse ? clip.count - 1 - step : step;
}
