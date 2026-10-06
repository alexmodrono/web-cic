/* eslint-disable @next/next/no-img-element -- the admin panel renders these outside the site's image pipeline. */

/** The club crest and wordmark on the admin sign-in page. Text follows the admin theme, light or dark. */
export function Logo() {
  return <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
    <img src="/images/crest.webp" alt="" width={64} height={64} />
    <span style={{ fontFamily: 'Georgia, serif', fontSize: 24, letterSpacing: '1.8px', lineHeight: 1, color: 'var(--theme-text)' }}>
      COMILLAS
      <span style={{ display: 'block', fontFamily: 'var(--font-body)', fontSize: 12, letterSpacing: '2.6px', marginTop: 7 }}>INVESTMENT CLUB</span>
    </span>
  </div>;
}

/** The crest alone, in the admin navigation. */
export function Icon() {
  return <img src="/images/crest.webp" alt="Comillas Investment Club" width={28} height={28} style={{ display: 'block' }} />;
}
