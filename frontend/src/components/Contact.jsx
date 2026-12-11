import { useState } from 'react';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import { CONTACT, INTERESTS } from '../content.js';

const EMPTY = { name: '', company: '', phone: '', email: '', message: '', website: '', interests: [] };
const FALLBACK = `We could not send your request right now. Please email ${CONTACT.email} or call ${CONTACT.phone}.`;

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState({ kind: 'idle', text: '' });
  const busy = status.kind === 'sending';

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const toggle = (value) =>
    setForm((f) => ({
      ...f,
      interests: f.interests.includes(value) ? f.interests.filter((v) => v !== value) : [...f.interests, value],
    }));

  async function submit(e) {
    e.preventDefault();
    const body = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, typeof v === 'string' ? v.trim() : v]));
    if (!body.name || (!body.phone && !body.email)) {
      setStatus({ kind: 'error', text: 'Please add your name and a phone number or email.' });
      return;
    }
    setStatus({ kind: 'sending', text: 'Sending…' });
    try {
      const r = await fetch('/api/assessments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (r.status === 201) {
        setStatus({ kind: 'ok', text: `Thank you, ${body.name}. We have received your request and will be in touch soon.` });
        setForm(EMPTY);
      } else if (r.status === 429) {
        setStatus({ kind: 'error', text: 'You have sent several requests already. Please try again later, or email us directly.' });
      } else if (r.status === 400) {
        const j = await r.json().catch(() => ({}));
        setStatus({ kind: 'error', text: Object.values(j.fields || {})[0] || 'Please check the details and try again.' });
      } else {
        setStatus({ kind: 'error', text: FALLBACK });
      }
    } catch {
      setStatus({ kind: 'error', text: FALLBACK });
    }
  }

  return (
    <section className="band night contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap ct">
        <Reveal>
          <p className="eyebrow">Get started</p>
          <h2 id="contact-title">Start with a free cloud assessment</h2>
          <p className="lede">
            We visit your unit, look at where your files and systems live today, and give you a written plan with a
            monthly cost estimate. You are under no obligation to go ahead.
          </p>
          <ul className="info">
            <li>
              <i>
                <Icon name="mail" size={18} />
              </i>
              <div>
                <span>Email</span>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </div>
            </li>
            <li>
              <i>
                <Icon name="phone" size={18} />
              </i>
              <div>
                <span>Phone</span>
                <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
              </div>
            </li>
            <li>
              <i>
                <Icon name="pin" size={18} />
              </i>
              <div>
                <span>Office</span>
                {CONTACT.office}
              </div>
            </li>
          </ul>
        </Reveal>

        <Reveal as="form" className="form" onSubmit={submit} noValidate delay={120}>
          <h3>Request your assessment</h3>
          <label>
            Your name
            <input name="name" autoComplete="name" required value={form.name} onChange={set('name')} />
          </label>
          <label>
            Company
            <input name="company" autoComplete="organization" value={form.company} onChange={set('company')} />
          </label>
          <label>
            Phone
            <input name="phone" type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" value={form.email} onChange={set('email')} />
          </label>

          <fieldset className="pick full">
            <legend>
              What do you need help with? <span>Choose one or more</span>
            </legend>
            <div className="opts">
              {INTERESTS.map((o) => {
                const on = form.interests.includes(o.value);
                return (
                  <label key={o.value} className={`op${on ? ' op--on' : ''}`}>
                    <input type="checkbox" name="interest" value={o.value} checked={on} onChange={() => toggle(o.value)} />
                    <span className="op__icon">
                      <Icon name={o.icon} size={21} />
                    </span>
                    <span className="op__text">
                      <b>{o.value}</b>
                      <small>{o.hint}</small>
                    </span>
                    <span className="op__check" aria-hidden="true">
                      <Icon name="check" size={13} strokeWidth={3} />
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* Honeypot: hidden from people, filled in only by spam bots. */}
          <label className="hp" aria-hidden="true">
            Website
            <input name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} />
          </label>

          <label className="full">
            What should we know?
            <textarea
              name="message"
              placeholder="For example: 3 units, about 2 TB of design files, Tally on one office PC"
              value={form.message}
              onChange={set('message')}
            />
          </label>

          <button className="btn btn--red btn--lg full" type="submit" disabled={busy}>
            {busy ? 'Sending…' : 'Request my assessment'}
          </button>
          <p className={`status status--${status.kind}`} role="status" aria-live="polite">
            {status.kind === 'sending' ? '' : status.text}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
