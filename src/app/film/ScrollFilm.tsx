'use client';
import { useEffect, useRef } from 'react';
import { clips, driftAt, layout, sample, scrollOrder, type Part, type Sample, type Segment, type Tier } from './clips';
import { createChoreography, needsChoreography } from './choreography';
import { FRAGMENT, VERTEX } from './shaders';

// A scroll-scrubbed film: several frame sequences composited on one WebGL canvas.
// Document scroll is the only timeline. Sharp frames sized for the screen load coarse to fine
// (every 8th frame of the whole film first), and the film shows the nearest sharp frame it has,
// so a first scroll on a new visit stays sharp and only moves at a lower frame rate until the
// gaps fill in. The poster uses the sharp opening frame and is visible before hydration.
// The current frame of each visible clip is uploaded as a texture, and the shader blends the
// outgoing and incoming clips during their overlap.

// Frames come over HTTP/2 or 3 from Cloudflare, so a few more requests in flight keep the line busy.
const MAX_PENDING = 8;
// A seek into an overlap can need two new frames immediately.
const BACKGROUND_LIMIT = MAX_PENDING - 2;
const STRIDES = [8, 4, 2, 1];
const MAX_WIDTH = 2560;
const GRADE: [number, number, number, number] = [1.02, 1.06, 0.96, 0.015];
const MODE = { wipe: 1, zoom: 2 } as const;

type Resources = {
  program: WebGLProgram;
  textures: [WebGLTexture, WebGLTexture];
  uploaded: [string | null, string | null];
  u: Record<'uA' | 'uB' | 'uRes' | 'uSizeA' | 'uSizeB' | 'uScaleA' | 'uScaleB' | 'uProgress' | 'uMode' | 'uGrade', WebGLUniformLocation | null>;
};

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function setup(gl: WebGL2RenderingContext): Resources | null {
  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
  const program = gl.createProgram();
  if (!vertex || !fragment || !program) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error(gl.getProgramInfoLog(program));
    return null;
  }
  gl.useProgram(program);
  const textures = [0, 1].map((unit) => {
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return texture as WebGLTexture;
  }) as [WebGLTexture, WebGLTexture];
  const names = ['uA', 'uB', 'uRes', 'uSizeA', 'uSizeB', 'uScaleA', 'uScaleB', 'uProgress', 'uMode', 'uGrade'] as const;
  const u = Object.fromEntries(names.map((name) => [name, gl.getUniformLocation(program, name)])) as Resources['u'];
  gl.uniform1i(u.uA, 0);
  gl.uniform1i(u.uB, 1);
  gl.uniform4f(u.uGrade, ...GRADE);
  return { program, textures, uploaded: [null, null], u };
}

export default function ScrollFilm() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const section = canvas?.closest('.campus-sequence');
    const journeyElement = section?.querySelector('.campus-journey');
    if (!canvas || !section || !journeyElement) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    // Browsers without CSS scroll-driven animations get the same caption choreography from here.
    const choreograph = needsChoreography() && !preference.matches ? createChoreography(section) : null;
    const journey = () => {
      const rect = journeyElement.getBoundingClientRect();
      return Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height - window.innerHeight)));
    };
    const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'high-performance' });
    if (!gl) {
      canvas.hidden = true; // the poster underneath stays visible
      if (!choreograph) return;
      const pose = () => choreograph(journey());
      pose();
      window.addEventListener('scroll', pose, { passive: true });
      window.addEventListener('resize', pose);
      return () => {
        window.removeEventListener('scroll', pose);
        window.removeEventListener('resize', pose);
      };
    }
    // The frame size follows the pixels the film covers. Portrait screens only see the middle of a
    // landscape frame and get a full-height slice of it. Visitors who asked to save data get md at most.
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const saveData = connection?.saveData === true;
    const pickTier = (): Tier => {
      const width = canvas.clientWidth || window.innerWidth;
      const height = canvas.clientHeight || window.innerHeight;
      if (width / Math.max(1, height) <= 0.75) return 'pt';
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const covered = Math.max(width, (height * 16) / 9) * dpr; // object-fit: cover of a 16:9 frame
      return covered > 1400 && !saveData ? 'hd' : 'md';
    };
    let tier: Tier = pickTier();
    const segments: Segment[] = layout(clips);
    const frames = new Map<string, HTMLImageElement>();
    const pending = new Map<string, HTMLImageElement>();
    const retryAfter = new Map<string, number>();
    let resources: Resources | null = null;
    let progress = 0;
    let raf = 0;
    let stopped = false;
    let lost = false;

    // Coarse-to-fine order over a tier: each pass radiates from the reader's frame in the current
    // clip, then covers the clips ahead, then the clips behind.
    function* sweep(view: Sample): Generator<string> {
      const seg = segments[view.a.segment];
      const ahead = seg.clip.reverse ? -1 : 1;
      // Give each clip a sharp opening even if the visitor jumps to it on their first scroll.
      for (const { clip } of segments) yield clip.frame(scrollOrder(clip, 0), tier);
      for (const stride of STRIDES) {
        for (let k = 1; k < seg.clip.count; k++) {
          const forward = view.a.frame + k * ahead;
          const back = view.a.frame - k * ahead;
          if (forward >= 0 && forward < seg.clip.count && forward % stride === 0) yield seg.clip.frame(forward, tier);
          if (back >= 0 && back < seg.clip.count && back % stride === 0) yield seg.clip.frame(back, tier);
        }
        for (let s = view.a.segment + 1; s < segments.length; s++) {
          const clip = segments[s].clip;
          for (let k = 0; k < clip.count; k += stride) yield clip.frame(scrollOrder(clip, k), tier);
        }
        for (let s = view.a.segment - 1; s >= 0; s--) {
          const clip = segments[s].clip;
          for (let k = clip.count - 1; k >= 0; k -= stride) yield clip.frame(scrollOrder(clip, k), tier);
        }
      }
    }

    const fetchFrame = (url: string, priority: 'high' | 'low') => {
      if (frames.has(url)) return;
      const loading = pending.get(url);
      if (loading) {
        if (priority === 'high') loading.fetchPriority = 'high';
        return;
      }
      if ((retryAfter.get(url) ?? 0) > Date.now()) return;
      const image = new window.Image();
      pending.set(url, image);
      image.decoding = 'async';
      image.fetchPriority = priority;
      const settle = (ok: boolean) => {
        pending.delete(url);
        if (stopped) return;
        if (ok) frames.set(url, image);
        else retryAfter.set(url, Date.now() + 10_000);
        requestDraw();
        pump();
      };
      image.onload = () => image.decode().then(() => settle(true), () => settle(true));
      image.onerror = () => settle(false);
      image.src = url;
    };

    const pump = () => {
      if (stopped || preference.matches) return;
      const view = sample(segments, progress);
      for (const part of [view.a, view.b]) {
        if (pending.size >= MAX_PENDING) return;
        if (part) fetchFrame(segments[part.segment].clip.frame(part.frame, tier), 'high');
      }
      if (pending.size >= BACKGROUND_LIMIT) return;
      for (const url of sweep(view)) {
        fetchFrame(url, 'low');
        if (pending.size >= BACKGROUND_LIMIT) return;
      }
    };

    const nearest = (part: Part) => {
      const { frame, segment } = part;
      const clip = segments[segment].clip;
      for (let k = 0; k < clip.count; k++) {
        for (const i of [frame + k, frame - k]) {
          if (i < 0 || i >= clip.count) continue;
          const url = clip.frame(i, tier);
          const image = frames.get(url);
          if (image) return { image, url, frame: i, part };
        }
      }
      return null;
    };

    const bind = (unit: 0 | 1, url: string, image: HTMLImageElement) => {
      if (!resources) return;
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, resources.textures[unit]);
      if (resources.uploaded[unit] !== url) {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
        resources.uploaded[unit] = url;
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.min(MAX_WIDTH, Math.round(canvas.clientWidth * dpr));
      const height = Math.round(width * (canvas.clientHeight / Math.max(1, canvas.clientWidth)));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
    };

    const draw = () => {
      raf = 0;
      if (stopped || lost || !resources || preference.matches) return;
      resize();
      const view = sample(segments, progress);
      const outgoing = nearest(view.a);
      const b = view.b ? nearest(view.b) : null;
      const a = outgoing ?? b;
      if (!a) return;
      const { part } = a;
      const { u } = resources;
      bind(0, a.url, a.image);
      gl.uniform2f(u.uRes, canvas.width, canvas.height);
      gl.uniform2f(u.uSizeA, a.image.naturalWidth, a.image.naturalHeight);
      gl.uniform1f(u.uScaleA, driftAt(segments[part.segment].clip, part.local));
      if (outgoing && view.b && b) {
        bind(1, b.url, b.image);
        gl.uniform2f(u.uSizeB, b.image.naturalWidth, b.image.naturalHeight);
        gl.uniform1f(u.uScaleB, driftAt(segments[view.b.segment].clip, view.b.local));
        gl.uniform1f(u.uProgress, view.progress);
        gl.uniform1i(u.uMode, MODE[segments[view.b.segment].clip.transition ?? 'wipe']);
      } else {
        gl.uniform1i(u.uMode, 0);
      }
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.dataset.clip = segments[part.segment].clip.id;
      canvas.dataset.frame = String(a.frame);
    };

    const requestDraw = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };

    const update = () => {
      if (preference.matches) return;
      tier = pickTier();
      const rect = journeyElement.getBoundingClientRect();
      progress = journey();
      choreograph?.(progress);
      if (rect.bottom <= 0 || rect.top >= window.innerHeight) return;
      requestDraw();
      pump();
    };

    const configure = () => {
      if (preference.matches) return; // CSS hides the canvas and the poster takes over
      update();
      pump();
    };

    const onOnline = () => {
      retryAfter.clear();
      pump();
    };

    const onLost = (event: Event) => {
      event.preventDefault();
      lost = true;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };
    const onRestored = () => {
      lost = false;
      resources = setup(gl);
      requestDraw();
    };

    resources = setup(gl);
    if (!resources) {
      canvas.hidden = true;
      return;
    }
    configure();
    canvas.addEventListener('webglcontextlost', onLost);
    canvas.addEventListener('webglcontextrestored', onRestored);
    document.addEventListener('scroll', update, { passive: true, capture: true });
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('online', onOnline);
    preference.addEventListener('change', configure);
    return () => {
      stopped = true;
      if (raf) cancelAnimationFrame(raf);
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
      document.removeEventListener('scroll', update, true);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('online', onOnline);
      preference.removeEventListener('change', configure);
      // Free GPU resources but keep the context alive: a remount reuses this canvas's context.
      if (resources) {
        resources.textures.forEach((texture) => gl.deleteTexture(texture));
        gl.deleteProgram(resources.program);
      }
    };
  }, []);
  return <canvas ref={ref} className="campus-film" aria-hidden="true" />;
}
