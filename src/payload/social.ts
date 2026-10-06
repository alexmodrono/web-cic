/** Platforms offered for the footer's social links. The footer draws one icon per value. */
export const socialPlatforms = [
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'x', label: 'X (Twitter)' },
  { value: 'youtube', label: 'YouTube' },
  { value: 'tiktok', label: 'TikTok' },
  { value: 'facebook', label: 'Facebook' },
  { value: 'threads', label: 'Threads' },
  { value: 'spotify', label: 'Spotify' },
  { value: 'other', label: 'Other' },
] as const;

export type SocialPlatform = (typeof socialPlatforms)[number]['value'];

export const socialName = (link: { platform: string; label?: string | null }) =>
  link.label?.trim() || socialPlatforms.find(({ value }) => value === link.platform)?.label.replace(/ \(.*\)$/, '') || 'Link';
