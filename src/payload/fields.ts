import type { Field } from 'payload';

/** A section label such as "01 / THE CLUB". */
export const sectionLabel = (defaultValue: string): Field => ({
  name: 'label', type: 'text', required: true, defaultValue, maxLength: 40,
  admin: { description: 'Small caps line above the heading.' },
});

/** A large heading whose last line is italic. Line breaks in the heading are kept. */
export const headingFields = (heading: string, accent: string): Field[] => [
  { name: 'heading', type: 'textarea', required: true, defaultValue: heading, maxLength: 60, admin: { description: 'Upright part of the heading. Press Enter to break a line. Keep to two short lines.' } },
  { name: 'accent', type: 'text', required: true, defaultValue: accent, maxLength: 40, admin: { description: 'Italic last line of the heading.' } },
];
