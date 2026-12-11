// One small icon set, drawn with strokes in currentColor so each place can colour it.
const PATHS = {
  vault: (
    <>
      <path d="M3 7.5a2 2 0 0 1 2-2h4.6l2 2.4H19a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <rect x="9" y="12.4" width="6" height="4.6" rx="1" fill="currentColor" stroke="none" />
      <path d="M10.2 12.4v-1.1a1.8 1.8 0 0 1 3.6 0v1.1" strokeWidth="1.6" />
    </>
  ),
  move: (
    <>
      <path d="M3 13h10M10 9.5l3.5 3.5-3.5 3.5" />
      <path d="M7 7.5A6 6 0 0 1 18.4 9a4 4 0 0 1 .6 7.9" opacity=".7" />
    </>
  ),
  dr: (
    <>
      <path d="M4.5 12a7.5 7.5 0 1 0 2.6-5.7" />
      <path d="M4 3.5v4h4" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z" />
      <circle cx="12" cy="12" r="2.6" fill="currentColor" stroke="none" />
    </>
  ),
  code: (
    <>
      <path d="M8.5 7.5 4 12l4.5 4.5M15.5 7.5 20 12l-4.5 4.5" />
      <path d="m13.2 5.5-2.4 13" opacity=".7" />
    </>
  ),
  pipe: (
    <>
      <circle cx="6" cy="12" r="2.6" fill="currentColor" stroke="none" />
      <circle cx="18" cy="12" r="2.6" fill="currentColor" stroke="none" />
      <path d="M8.6 12h6.8M6 4.5v5M18 14.5v5" opacity=".7" />
    </>
  ),
  box: (
    <>
      <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z" />
      <path d="m4 7.5 8 4.5 8-4.5M12 12v9" opacity=".7" />
    </>
  ),
  rupee: <path d="M6.5 4.5h11M6.5 9h11M6.5 4.5h3a4.3 4.3 0 0 1 0 8.6h-3l8 6.4" />,
  pattern: <path d="m4 19 6.5-14L17 19M6.8 13.5h7.4" />,
  doc: (
    <>
      <path d="M6 3h8.5L19 7.5V21H6z" />
      <path d="M14 3v5h5M9 12.5h7M9 16.5h7" opacity=".8" />
    </>
  ),
  restore: (
    <>
      <path d="M4 12a8 8 0 1 0 2.4-5.7" />
      <path d="M4 3.5V8h4.5" />
      <path d="M12 8v4.5l3 1.8" opacity=".8" />
    </>
  ),
  shield: (
    <>
      <path d="M12 2.8 19.5 6v5.6c0 4.6-3.2 7.8-7.5 9.6-4.3-1.8-7.5-5-7.5-9.6V6z" />
      <path d="m8.8 12 2.2 2.2 4.4-4.6" />
    </>
  ),
  shieldCheck: (
    <>
      <path d="M12 2.8 19.5 6v5.6c0 4.6-3.2 7.8-7.5 9.6-4.3-1.8-7.5-5-7.5-9.6V6z" />
      <path d="m8.8 12 2.2 2.2 4.4-4.6" />
    </>
  ),
  factory: <path d="M3 20V10.5l5.5-4v4l5.5-4v4l5.5-4V20zM7 16h2M11.5 16h2M16 16h1.5" />,
  lock: (
    <>
      <rect x="5" y="10.5" width="14" height="10" rx="2" />
      <path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="m15 15 5.5 5.5" />
    </>
  ),
  plan: (
    <>
      <path d="M5 3.5h14v17H5z" />
      <path d="M8.5 8.5h7M8.5 12.5h7M8.5 16.5h4" opacity=".8" />
    </>
  ),
  arrow: <path d="M4 12h13M12.5 6.5 18 12l-5.5 5.5" />,
  browser: (
    <>
      <rect x="2.5" y="4" width="19" height="16" rx="2.5" />
      <path d="M2.5 8.5h19" />
    </>
  ),
  question: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.4 9.4a2.7 2.7 0 1 1 3.7 2.5c-.7.3-1.1.9-1.1 1.6v.6" />
      <circle cx="12" cy="17.2" r="1.1" fill="currentColor" stroke="none" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </>
  ),
  phone: <path d="M5 3h3.6l1.8 4.6-2.3 1.4a10.5 10.5 0 0 0 5 5l1.4-2.3L19 13.4V17a2.3 2.3 0 0 1-2.3 2.3A14.7 14.7 0 0 1 2.7 5.3 2.3 2.3 0 0 1 5 3z" />,
  pin: (
    <>
      <path d="M12 21s7-6.2 7-11.8a7 7 0 0 0-14 0C5 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.3" r="2.4" />
    </>
  ),
};

export default function Icon({ name, size = 24, strokeWidth = 2, className }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name]}
    </svg>
  );
}
