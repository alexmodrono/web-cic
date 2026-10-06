'use client';
import { useEffect, useRef } from 'react';
import type { Career, Organisation } from '@/payload-types';

const logoUrl = (organisation: Organisation) => (typeof organisation.logo === 'object' && organisation.logo?.url) || '';

/** Alumni destinations as a looping logo strip. The second copy only completes the loop. */
export default function FirmMarquee({ firms: chosen, label, more, className = '' }: { firms: Career['firms']; label: string; more: string; className?: string }) {
  const track = useRef<HTMLDivElement>(null);
  // Library entries without a logo have nothing to show in a logo strip.
  const firms = (chosen ?? []).filter((firm): firm is Organisation => typeof firm === 'object' && firm !== null && !!logoUrl(firm));
  useEffect(() => {
    // Near-square marks (shields, boxes) get more height than wide wordmarks. SVGs carry no stored size, so measure them here.
    const mark = (img: HTMLImageElement) => { if (img.naturalHeight && img.naturalWidth / img.naturalHeight < 1.6) img.parentElement?.classList.add('tall'); };
    track.current?.querySelectorAll('img').forEach((img) => (img.complete ? mark(img) : img.addEventListener('load', () => mark(img), { once: true })));
  }, [firms]);
  if (!firms.length) return null;

  return <div className={`logo-marquee ${className}`.trim()} role="region" aria-label={label}>
    <p className="alumni-more">{more}</p>
    <div className="logo-viewport"><div className="logo-track" ref={track}>{[0, 1].map((copy) => firms.map((f) => {
      const Tag = f.url ? 'a' : 'span';
      // eslint-disable-next-line @next/next/no-img-element
      const img = <img src={logoUrl(f)} alt={copy === 0 ? f.name : ''} />;
      return <Tag key={`${copy}-${f.id ?? f.name}`} {...(f.url ? { href: f.url, target: '_blank', rel: 'noreferrer' } : {})} aria-hidden={copy === 1 || undefined} tabIndex={copy === 1 ? -1 : undefined}>{img}</Tag>;
    }))}</div></div>
  </div>;
}
