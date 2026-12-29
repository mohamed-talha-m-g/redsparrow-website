import { useRef } from 'react';
import usePicture from '../usePicture.js';

// The Red Sparrow mark: a one-line cloud, finished by the sparrow flying out of it.
export default function Logo({ small = false }) {
  const ref = useRef(null);
  usePicture(ref);
  const gradient = small ? 'logo-small' : 'logo';
  return (
    <a className={`logo${small ? ' logo--small' : ''}`} href="#top" aria-label="Red Sparrow Cloud Computing, back to top">
      <svg ref={ref} className="logo__mark" viewBox="1 15 121 93" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={gradient} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#d3182a" />
            <stop offset="0.55" stopColor="#ff2f41" />
            <stop offset="1" stopColor="#ff7a4a" />
          </linearGradient>
        </defs>
        <path
          d="M42 103 H32 C16 103 7 92 7 79 C7 65 17 56 30 54 C32 34 47 22 64 22 C78 22 89 29 95 40"
          fill="none"
          stroke="#ff3b47"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <g transform="translate(45 44) scale(0.56)">
          <path d="M70 70 C52 62 40 48 34 22 C50 28 60 34 66 42 C64 30 64 16 70 0 C86 14 94 34 94 52 Z" fill={`url(#${gradient})`} />
          <path
            d="M46 80 L12 82 L24 90 L10 101 L30 100 L26 112 L58 97 C76 100 114 88 116 58 L132 47 L114 44 C104 34 88 39 80 53 C66 60 54 70 46 80Z"
            fill={`url(#${gradient})`}
          />
          <path d="M66 43 C70 52 76 59 84 64" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="106" cy="50" r="4" fill="#fff" />
        </g>
      </svg>
      <span className="logo__text">
        <b>Red Sparrow</b>
        <span>Cloud Computing</span>
      </span>
    </a>
  );
}
