'use client';

import { useId, useState } from 'react';
import { draftEmail } from './contact-draft';

type Topic = { label: string; subject: string };

/**
 * Drafts an email in the visitor's own mail app; nothing is sent to or stored by the site.
 * Without JavaScript the form still works: a GET to a mailto: address turns the fields named
 * `subject` and `body` into the draft's subject and text.
 */
export default function FooterContactForm({ email, topics }: { email: string; topics: Topic[] }) {
  const id = useId();
  const [status, setStatus] = useState('');

  return <form className="footer-form" action={`mailto:${email}`} method="get" onSubmit={(event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    window.location.href = draftEmail(email, { subject: String(data.get('subject')), message: String(data.get('body') ?? ''), name: String(data.get('name') ?? '') });
    setStatus(`Your mail app should open with the email ready. If it does not, write to ${email}.`);
  }}>
    <div className="footer-form-row">
      <label htmlFor={`${id}-topic`}>Topic</label>
      <select id={`${id}-topic`} name="subject">{topics.map((topic) => <option key={topic.subject} value={topic.subject}>{topic.label}</option>)}</select>
    </div>
    <div className="footer-form-row">
      <label htmlFor={`${id}-name`}>Your name</label>
      <input id={`${id}-name`} name="name" autoComplete="name" />
    </div>
    <div className="footer-form-row footer-form-message">
      <label htmlFor={`${id}-message`}>Message</label>
      <textarea id={`${id}-message`} name="body" rows={2} />
    </div>
    <div className="footer-form-actions">
      <button type="submit" className="button light">Draft email <span aria-hidden="true">↗</span></button>
      <button type="button" className="footer-copy" onClick={async () => {
        try { await navigator.clipboard.writeText(email); setStatus('Email address copied.'); } catch { setStatus(email); }
      }}>Copy address</button>
    </div>
    <p className="footer-form-status" role="status">{status}</p>
  </form>;
}
