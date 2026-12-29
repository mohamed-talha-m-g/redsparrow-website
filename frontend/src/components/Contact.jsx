import { useRef, useState } from 'react';
import Button from './Button.jsx';
import Fill from './Fill.jsx';
import { BOOKING, CONTACT, INTERESTS } from '../content.js';

const EMPTY = { name: '', email: '', phone: '', website: '' };
const FALLBACK = `We could not send your request right now. Please email ${CONTACT.email} or call ${CONTACT.phone}.`;

// Same rules as backend/src/validate.js. Returns [field, message] for the first problem, or null.
function findProblem({ name, email, phone }) {
  if (name.length < 2) return ['name', 'Please enter your name.'];
  if (!email && !phone) return ['email', 'Please give an email or a phone number.'];
  if (email && !/^[^\s@]+@([^\s@.]+\.)+[^\s@.]{2,}$/.test(email)) return ['email', 'Please check the email address.'];
  if (phone && !/^[+0-9 ()-]{7,20}$/.test(phone)) return ['phone', 'Please check the phone number.'];
  return null;
}

// Sends the request and returns the status to show.
async function send(body) {
  try {
    const r = await fetch('/api/assessments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (r.status === 201) {
      return { kind: 'ok', text: `Thank you, ${body.name}. We have your request and will reply to fix a time.` };
    }
    if (r.status === 429) {
      return { kind: 'error', text: 'You have sent several requests already. Please try again later, or email us directly.' };
    }
    if (r.status === 400) {
      const j = await r.json().catch(() => ({}));
      return { kind: 'error', text: Object.values(j.fields || {})[0] || 'Please check the details and try again.' };
    }
  } catch {
    // No connection: show the same message as a server error.
  }
  return { kind: 'error', text: FALLBACK };
}

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [interest, setInterest] = useState(INTERESTS[0]);
  const [status, setStatus] = useState({ kind: 'idle', text: BOOKING.hint });
  const formRef = useRef(null);
  const busy = status.kind === 'sending';

  const field = (name) => ({
    name,
    value: form[name],
    onChange: (e) => setForm((f) => ({ ...f, [name]: e.target.value })),
    'aria-invalid': status.field === name,
  });

  async function submit(e) {
    e.preventDefault();
    if (busy) return;
    const body = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, v.trim()]));
    const problem = findProblem(body);
    if (problem) {
      setStatus({ kind: 'error', field: problem[0], text: problem[1] });
      formRef.current.elements[problem[0]].focus();
      return;
    }
    setStatus({ kind: 'sending', text: 'Sending…' });
    const result = await send({ ...body, interests: [interest] });
    setStatus(result);
    if (result.kind === 'ok') setForm(EMPTY);
  }

  return (
    <section className="wrap contact" id="contact" aria-labelledby="contact-title">
      <div className="contact__text">
        <h2 id="contact-title">{BOOKING.title}</h2>
        <p>{BOOKING.text}</p>
        <a className="contact__phone" href={CONTACT.phoneHref}>
          {CONTACT.phone}
        </a>
        <span>
          <span className="contact__or">Or email us:</span>{' '}
          <a className="contact__email" href={`mailto:${CONTACT.email}`}>
            {CONTACT.email}
          </a>
        </span>
      </div>

      <form className="form" ref={formRef} onSubmit={submit} noValidate>
        <Fill colour="#fff" />
        <fieldset className="topics">
          <legend>What would you like to see?</legend>
          {INTERESTS.map((name) => (
            <label key={name}>
              <input type="radio" name="interest" value={name} checked={interest === name} onChange={() => setInterest(name)} />
              <span>
                {interest === name && <Fill colour="#16121c" />}
                {name}
              </span>
            </label>
          ))}
        </fieldset>
        <label className="field">
          Your name
          <input type="text" autoComplete="name" maxLength={100} {...field('name')} />
        </label>
        <label className="field">
          Email
          <input type="email" autoComplete="email" maxLength={254} {...field('email')} />
        </label>
        <label className="field">
          Phone (optional if you give an email)
          <input type="tel" autoComplete="tel" maxLength={20} {...field('phone')} />
        </label>

        {/* Honeypot: hidden from people, filled in only by spam bots. */}
        <label className="honeypot" aria-hidden="true">
          Website
          <input tabIndex={-1} autoComplete="off" {...field('website')} />
        </label>

        <Button type="submit" disabled={busy}>
          {busy ? 'Sending…' : 'Book my demo'}
        </Button>
        <p className={`form__status form__status--${status.kind}`} role="status">
          {status.text}
        </p>
      </form>
    </section>
  );
}
