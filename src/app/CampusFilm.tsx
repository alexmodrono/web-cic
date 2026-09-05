'use client';
import { useEffect, useRef } from 'react';

export default function CampusFilm() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    const section = video?.closest('.campus-sequence');
    if (!video || !section) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let target = 0;
    const seek = () => {
      if (!video.seeking && video.readyState >= 2 && Math.abs(video.currentTime - target) > 1 / 24) video.currentTime = target;
    };
    const update = () => {
      frame = 0;
      if (preference.matches) return;
      const rect = section.getBoundingClientRect();
      const distance = Math.max(1, rect.height - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / distance));
      target = progress * Math.max(0, (video.duration || 6) - 0.05);
      seek();
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const configure = () => {
      if (preference.matches) {
        video.removeAttribute('src');
        video.load();
      } else {
        video.src = '/video/campus.mp4';
        video.load();
        schedule();
      }
    };
    configure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    video.addEventListener('loadeddata', schedule);
    video.addEventListener('seeked', seek);
    preference.addEventListener('change', configure);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      video.removeEventListener('loadeddata', schedule);
      video.removeEventListener('seeked', seek);
      preference.removeEventListener('change', configure);
      video.removeAttribute('src');
      video.load();
    };
  }, []);
  return <video ref={ref} className="campus-film" poster="/images/campus-poster.jpg" muted playsInline preload="auto" aria-hidden="true" tabIndex={-1} />;
}
