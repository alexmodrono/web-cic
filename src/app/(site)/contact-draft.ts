/** A mailto: link that opens the visitor's mail app with the subject and a short, signed message. */
export function draftEmail(email: string, { subject, message, name }: { subject: string; message?: string; name?: string }) {
  const body = ['Hello CIC team,', message?.trim(), name?.trim()].filter(Boolean).join('\n\n');
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Topics used when Site settings leaves the list empty. */
export const standardTopics = [
  { label: 'Joining the club', subject: 'Joining Comillas Investment Club' },
  { label: 'Partnerships and sponsorship', subject: 'Partnership with Comillas Investment Club' },
  { label: 'Speaking at an event', subject: 'Speaking at a CIC event' },
  { label: 'Alumni', subject: 'CIC alumni' },
  { label: 'Something else', subject: 'Hello from the website' },
];

export const contactTopics = (topics?: { label: string; subject: string }[] | null) =>
  (topics?.length ? topics : standardTopics).map(({ label, subject }) => ({ label, subject }));
