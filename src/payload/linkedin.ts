/** Only allow links to LinkedIn; these values are rendered as public profile/post links. */
export function validateLinkedIn(value: string | null | undefined): true | string {
  if (!value) return true;
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' && (url.hostname === 'linkedin.com' || url.hostname.endsWith('.linkedin.com')) && !url.username && !url.password) return true;
  } catch { /* Return a helpful validation message below. */ }
  return 'Enter a full LinkedIn URL, starting with https://www.linkedin.com/.';
}
