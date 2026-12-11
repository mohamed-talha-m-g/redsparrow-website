'use strict';

// Services a visitor can pick on the "What do you need help with?" cards.
// Must match the value="" attributes in frontend/public/index.html.
const ALLOWED_INTERESTS = [
  'Secure backup and file storage',
  'Moving our systems to the cloud',
  'Managed cloud and monitoring',
  'Disaster recovery',
  'Website and application hosting',
  'Security review',
  'Cloud cost review',
  'Not sure yet',
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+0-9 ()-]{7,20}$/;

function clean(value, max) {
  if (value === undefined || value === null) return '';
  if (typeof value !== 'string') return null; // wrong type
  const trimmed = value.trim().replace(/\s+/g, ' ');
  return trimmed.length > max ? null : trimmed;
}

/**
 * Validates and normalises an assessment request.
 * Returns { ok: true, data } or { ok: false, errors: { field: message } }.
 */
function validateAssessment(body) {
  const errors = {};
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { ok: false, errors: { body: 'Request body must be a JSON object.' } };
  }

  const name = clean(body.name, 100);
  const company = clean(body.company, 150);
  const phone = clean(body.phone, 20);
  const email = clean(body.email, 254);
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (name === null || name.length < 2) errors.name = 'Please enter your name (2 to 100 characters).';
  if (company === null) errors.company = 'Company name is too long.';
  if (phone === null || (phone && !PHONE_RE.test(phone))) errors.phone = 'Please enter a valid phone number.';
  if (email === null || (email && !EMAIL_RE.test(email))) errors.email = 'Please enter a valid email address.';
  if (!errors.phone && !errors.email && !phone && !email) {
    errors.contact = 'Please give a phone number or an email address.';
  }
  if (message.length > 2000) errors.message = 'Message is too long (2000 characters at most).';

  let interests = body.interests ?? [];
  if (!Array.isArray(interests) || interests.length > ALLOWED_INTERESTS.length) {
    errors.interests = 'Invalid service selection.';
  } else {
    interests = [...new Set(interests)];
    if (!interests.every((i) => ALLOWED_INTERESTS.includes(i))) {
      errors.interests = 'Invalid service selection.';
    }
  }

  if (Object.keys(errors).length) return { ok: false, errors };
  return {
    ok: true,
    data: {
      name,
      company: company || null,
      phone: phone || null,
      email: email ? email.toLowerCase() : null,
      interests,
      message: message || null,
    },
  };
}

module.exports = { validateAssessment, ALLOWED_INTERESTS };
