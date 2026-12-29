import { useRef } from 'react';
import usePicture from '../usePicture.js';

// One small icon set, drawn with strokes in currentColor so each place can colour it.
const PATHS = {
  arrow: <path d="M4 12h15M13 6l6 6-6 6" />,
  back: (
    <>
      <path d="M9 14 4 9l5-5" />
      <path d="M4 9h10a6 6 0 0 1 0 12h-3" />
    </>
  ),
  bars: <path d="M4 20V11M10 20V5M16 20v-7M22 20H2" />,
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="3" />
      <path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4" />
    </>
  ),
  card: (
    <>
      <rect x="2" y="6" width="20" height="14" rx="3" />
      <path d="M2 11h20M6 16h4" />
    </>
  ),
  certificate: (
    <>
      <path d="M4 4h16v12H4zM8 8h8M8 12h4" />
      <circle cx="16" cy="17" r="3" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="13" r="8" />
      <path d="M12 9v4l3 2M9 2h6" />
    </>
  ),
  cloud: <path d="M7 18a4.5 4.5 0 0 1-.4-9A6 6 0 0 1 18 9.5a4.3 4.3 0 0 1 0 8.5z" />,
  code: <path d="M8 7 3 12l5 5M16 7l5 5-5 5M13.5 5l-3 14" />,
  document: <path d="M6 2h9l5 5v15H6zM14 2v6h6M10 13h6M10 17h4" />,
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="2" />
      <rect x="14" y="3" width="7" height="7" rx="2" />
      <rect x="3" y="14" width="7" height="7" rx="2" />
      <rect x="14" y="14" width="7" height="7" rx="2" />
    </>
  ),
  medal: (
    <>
      <circle cx="12" cy="9" r="6" />
      <path d="M8.5 14 7 22l5-3 5 3-1.5-8" />
    </>
  ),
  megaphone: <path d="M3 10v4h4l8 5V5L7 10zM19 9a4 4 0 0 1 0 6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  personAbsent: (
    <>
      <circle cx="9" cy="8" r="4" />
      <path d="M2 21c0-4 3-6 7-6s7 2 7 6M16 4l5 5M21 4l-5 5" />
    </>
  ),
  personDone: (
    <>
      <circle cx="9" cy="8" r="4" />
      <path d="M2 21c0-4 3-6 7-6 2 0 3.5.5 4.5 1.3M14 19l3 3 5-6" />
    </>
  ),
  personNext: (
    <>
      <circle cx="9" cy="8" r="4" />
      <path d="M2 21c0-4 3-6 7-6s7 2 7 6M16 6h6M19 3l3 3-3 3" />
    </>
  ),
  phone: (
    <>
      <rect x="6" y="2" width="12" height="20" rx="3" />
      <path d="M10 18h4" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  refresh: <path d="M20 11a8 8 0 1 0-2.3 6M20 5v6h-6" />,
};

export default function Icon({ name, size = 24, strokeWidth = 1.9, className }) {
  const ref = useRef(null);
  usePicture(ref);
  return (
    <svg
      ref={ref}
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
