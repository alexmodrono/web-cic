// Scroll choreography for browsers without CSS scroll-driven animations (Safari before iOS 26, Firefox).
// Mirrors the ranges in globals.css: progress is the pinned journey from 0 to 1.
type Pose = { o?: number; y?: number; shade?: number };
type Track = { selector: string; from: number; to: number; keys: [number, Pose][]; stagger?: number };

const tracks: Track[] = [
  { selector: '.hero-foot a', from: 0, to: 0.08, keys: [[0, { o: 1 }], [1, { o: 0 }]] },
  { selector: '.hero-copy', from: 0.28, to: 0.36, keys: [[0, { o: 1, y: 0 }], [1, { o: 0, y: -70 }]] },
  { selector: '.hero-top', from: 0.3, to: 0.36, keys: [[0, { o: 1 }], [1, { o: 0 }]] },
  { selector: '.hero-shade', from: 0.84, to: 1, keys: [[0, { shade: 0 }], [1, { shade: 1 }]] },
  { selector: '.hero-foot', from: 0.84, to: 1, keys: [[0, { o: 1 }], [1, { o: 0 }]] },
  { selector: '.film-about', from: 0.39, to: 0.65, keys: [[0, { o: 0, y: 48 }], [0.22, { o: 1, y: 0 }], [0.8, { o: 1, y: 0 }], [1, { o: 0, y: -48 }]] },
  { selector: '.film-about-grid>div', from: 0.41, to: 0.47, keys: [[0, { o: 0, y: 28 }], [1, { o: 1, y: 0 }]] },
  { selector: '.film-stats>div', from: 0.41, to: 0.47, keys: [[0, { o: 0, y: 28 }], [1, { o: 1, y: 0 }]], stagger: 0.01 },
  { selector: '.film-programmes', from: 0.7, to: 0.75, keys: [[0, { o: 0 }], [1, { o: 1 }]] },
];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function poseAt(keys: [number, Pose][], t: number): Pose {
  let prev = keys[0];
  for (const key of keys) {
    if (t <= key[0]) {
      const span = key[0] - prev[0];
      const u = span > 0 ? (t - prev[0]) / span : 1;
      return { o: lerp(prev[1].o ?? 1, key[1].o ?? 1, u), y: lerp(prev[1].y ?? 0, key[1].y ?? 0, u), shade: lerp(prev[1].shade ?? 0, key[1].shade ?? 0, u) };
    }
    prev = key;
  }
  return prev[1];
}

/** True when the page must animate its pinned captions from JavaScript. */
export const needsChoreography = () =>
  typeof window !== 'undefined' && !(
    window.CSS?.supports?.('animation-timeline: view()') &&
    window.CSS?.supports?.('timeline-scope: --campus')
  );

/** Resolves the choreographed elements once and returns a function that poses them for a progress value. */
export function createChoreography(root: Element) {
  const resolved = tracks.map((track) => ({ track, elements: Array.from(root.querySelectorAll<HTMLElement>(track.selector)) }));
  return (progress: number) => {
    for (const { track, elements } of resolved) {
      elements.forEach((element, index) => {
        const offset = (track.stagger ?? 0) * index;
        const t = clamp01((progress - track.from - offset) / (track.to - track.from));
        const pose = poseAt(track.keys, t);
        if (track.selector === '.hero-shade') {
          // Set on the sequence so the programme scrim can fade against the same value.
          (root as HTMLElement).style.setProperty('--shade', String(pose.shade ?? 0));
          return;
        }
        element.style.opacity = String(pose.o ?? 1);
        element.style.translate = `0 ${pose.y ?? 0}px`;
        if (track.selector === '.film-programmes') {
          element.style.visibility = (pose.o ?? 1) === 0 ? 'hidden' : 'visible';
        }
      });
    }
  };
}
