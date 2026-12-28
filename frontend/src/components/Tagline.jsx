import { TAGLINE } from '../content.js';

// Kept away from the logo on purpose, so it never reads as part of the company name.
export default function Tagline({ large = false }) {
  return <p className={`tagline${large ? ' tagline--large' : ''}`}>{TAGLINE}</p>;
}
