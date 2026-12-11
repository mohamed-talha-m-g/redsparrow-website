// The Red Sparrow mark: a cloud holding a locked laptop, a company file and a gear.
// It scales with its CSS size, so it stays sharp on any screen.
export function LogoMark({ className }) {
  return (
    <svg className={className} viewBox="-4 -2 128 90" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="rs-logo-g" gradientUnits="userSpaceOnUse" x1="0" y1="4" x2="24" y2="20">
          <stop offset="0" stopColor="#ff6b4a" />
          <stop offset="1" stopColor="#d9142a" />
        </linearGradient>
      </defs>
      <path
        transform="scale(5) translate(0 -3.6)"
        d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z"
        fill="url(#rs-logo-g)"
      />
      <path d="M33 20 C38 12 47 8 57 8" stroke="#fff" strokeOpacity=".35" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M12 38 h11 l5 5 v17 h-16z" fill="#fff" />
      <path d="M23 38 v5 h5z" fill="#ffc2bd" />
      <path d="M15 48 h10 M15 52 h10 M15 56 h6" stroke="#e3162b" strokeWidth="1.6" />
      <rect x="35" y="28" width="50" height="34" rx="3.5" fill="#fff" />
      <rect x="38.5" y="31.5" width="43" height="27" rx="1.5" fill="#a80f1e" />
      <rect x="38.5" y="31.5" width="43" height="5.5" rx="1.5" fill="#c81e2b" />
      <circle cx="42" cy="34.2" r="1" fill="#fff" />
      <circle cx="45.4" cy="34.2" r="1" fill="#fff" opacity=".7" />
      <circle cx="48.8" cy="34.2" r="1" fill="#fff" opacity=".5" />
      <path d="M55.5 46 v-3.4 a4.5 4.5 0 0 1 9 0 V46" stroke="#fff" strokeWidth="2.4" fill="none" />
      <rect x="52.5" y="45.5" width="15" height="10.5" rx="2" fill="#fff" />
      <circle cx="60" cy="50" r="1.6" fill="#a80f1e" />
      <path d="M60 50.5 v2.6" stroke="#a80f1e" strokeWidth="1.4" />
      <path d="M28 62 h64 l-4 6 h-56z" fill="#fff" />
      <path d="M54 62 h12 v1.6 h-12z" fill="#ffc2bd" />
      <path
        d="M110.50,47.00 L110.32,48.85 L107.65,49.76 L106.99,51.00 L107.72,53.72 L106.28,54.90 L103.76,53.65 L102.40,54.06 L101.00,56.50 L99.15,56.32 L98.24,53.65 L97.00,52.99 L94.28,53.72 L93.10,52.28 L94.35,49.76 L93.94,48.40 L91.50,47.00 L91.68,45.15 L94.35,44.24 L95.01,43.00 L94.28,40.28 L95.72,39.10 L98.24,40.35 L99.60,39.94 L101.00,37.50 L102.85,37.68 L103.76,40.35 L105.00,41.01 L107.72,40.28 L108.90,41.72 L107.65,44.24 L108.06,45.60Z"
        fill="#fff"
      />
      <circle cx="101" cy="47" r="3.4" fill="#d9142a" />
    </svg>
  );
}

export default function Logo({ compact = false }) {
  return (
    <a className={`logo${compact ? ' logo--compact' : ''}`} href="#top" aria-label="Red Sparrow Cloud Computing, back to top">
      <LogoMark className="logo__mark" />
      <span className="logo__text">
        <b>Red Sparrow</b>
        <small>Cloud Computing Pvt. Ltd.</small>
      </span>
    </a>
  );
}
