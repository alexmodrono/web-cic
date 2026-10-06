import assert from 'node:assert/strict';
import test from 'node:test';
import { draftEmail } from './contact-draft.ts';

test('drafts an email with an encoded subject, message and signature', () => {
  const url = new URL(draftEmail('contact@example.com', { subject: 'Partnership & sponsorship', message: 'Hola, ¿podemos hablar?\nGracias', name: ' Ana ' }));
  assert.equal(url.protocol, 'mailto:');
  assert.equal(url.pathname, 'contact@example.com');
  assert.equal(url.searchParams.get('subject'), 'Partnership & sponsorship');
  assert.equal(url.searchParams.get('body'), 'Hello CIC team,\n\nHola, ¿podemos hablar?\nGracias\n\nAna');
});

test('leaves out an empty message and name', () => {
  const url = new URL(draftEmail('contact@example.com', { subject: 'Hello', message: '  ', name: '' }));
  assert.equal(url.searchParams.get('body'), 'Hello CIC team,');
});
