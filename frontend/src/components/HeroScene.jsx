import { useRef } from 'react';
import usePicture from '../usePicture.js';

// [x, y, size, brightness] of each star.
const STARS = [
  [467, 290, 1.3, 0.4], [524, 304, 1, 0.25], [528, 247, 1.8, 0.6], [194, 52, 1.3, 0.4],
  [149, 50, 1.8, 0.6], [46, 308, 1.3, 0.4], [634, 84, 1.8, 0.25], [545, 36, 1, 0.25],
  [198, 127, 1.8, 0.25], [479, 171, 1.3, 0.6], [204, 269, 1, 0.6], [305, 259, 1, 0.6],
  [91, 238, 1.8, 0.4], [420, 286, 1, 0.6], [264, 165, 1, 0.6], [299, 19, 1, 0.6],
  [114, 209, 1, 0.4], [399, 38, 1, 0.6], [4, 113, 1, 0.25], [485, 196, 1.8, 0.4],
  [433, 41, 1.8, 0.6], [207, 142, 1.3, 0.25], [322, 174, 1, 0.4], [124, 72, 1, 0.6],
  [107, 9, 1, 0.4], [502, 94, 1.8, 0.6], [196, 233, 1.8, 0.25], [138, 218, 1.8, 0.4],
  [123, 206, 1.3, 0.25], [4, 142, 1.8, 0.4], [24, 111, 1, 0.4], [620, 299, 1, 0.25],
  [153, 113, 1.3, 0.4], [13, 316, 1.3, 0.4], [399, 41, 1, 0.25], [217, 302, 1.8, 0.25],
  [19, 311, 1.3, 0.4], [468, 69, 1.8, 0.4], [592, 73, 1.3, 0.25], [161, 163, 1, 0.6],
  [259, 101, 1, 0.6], [571, 104, 1.8, 0.4], [498, 313, 1, 0.4], [52, 57, 1, 0.25],
];

/* The sparrow carries a document from the laptop up to the cloud, and a padlock closes on it.
   All the movement is in styles.css ("hero scene"). */
export default function HeroScene() {
  const ref = useRef(null);
  usePicture(ref);
  return (
    <svg ref={ref} viewBox="0 0 640 540" role="img" aria-label="A red sparrow carries a document from a laptop up to a cloud, and a padlock closes on it. A tablet and a phone stand beside the laptop" className="scene">
      <defs>
        <radialGradient id="scene-gl">
          <stop offset="0" stopColor="#ff3b47" stopOpacity="0.5" />
          <stop offset="1" stopColor="#ff3b47" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="scene-cl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#ffcfc8" />
        </linearGradient>
        <linearGradient id="scene-mg">
          <stop offset="0" stopColor="#000" />
          <stop offset="0.2" stopColor="#fff" />
          <stop offset="0.75" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <linearGradient id="scene-hl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#33232d" />
          <stop offset="1" stopColor="#0d0b10" />
        </linearGradient>
      </defs>
      {STARS.map(([cx, cy, r, opacity]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill="#fff" opacity={opacity} />
      ))}
      <circle cx="500" cy="150" r="210" fill="url(#scene-gl)" />
      <mask id="scene-mk">
        <rect x="-60" y="380" width="760" height="180" fill="url(#scene-mg)" />
      </mask>
      <path mask="url(#scene-mk)" d="M-60 470 C60 424 190 436 300 456 C420 478 540 462 700 440 V560 H-60Z" fill="url(#scene-hl)" />
      <path d="M152 400 C165 215 330 360 398 238" fill="none" stroke="#ff5a4a" strokeOpacity="0.32" strokeWidth="4" strokeLinecap="round" strokeDasharray="2 13" />
      <path data-live className="trail" d="M152 400 C165 215 330 360 398 238" pathLength="1" fill="none" stroke="#ff3b47" strokeWidth="5" strokeLinecap="round" strokeDasharray="1" />
      <path d="M374 246 L399 236 L402 263" fill="none" stroke="#ff3b47" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <g>
        <rect x="86" y="376" width="132" height="86" rx="9" fill="#f6eef0" />
        <rect x="94" y="384" width="116" height="70" rx="4" fill="#2a1c26" />
        <path d="M108 402 h52 M108 416 h74 M108 430 h40" stroke="#ff8a4c" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
        <path d="M62 462 h180 l-10 13 h-160 z" fill="#d9c8cd" />
        <path d="M134 462 h36 v4 h-36 z" fill="#a8949b" />
      </g>
      <g className="dev">
        <rect x="272" y="382" width="76" height="100" rx="9" fill="#f6eef0" />
        <rect x="279" y="389" width="62" height="86" rx="4" fill="#2a1c26" />
        <path d="M288 404 h28 M288 417 h42 M288 430 h22" stroke="#ff8a4c" strokeWidth="4.500" strokeLinecap="round" opacity="0.85" />
        <rect x="288" y="444" width="20" height="20" rx="4" fill="#ff3b47" />
        <rect x="313" y="444" width="20" height="20" rx="4" fill="#5a3d4a" />
      </g>
      <g className="dev dev--late">
        <rect x="380" y="406" width="44" height="82" rx="9" fill="#f6eef0" />
        <rect x="385" y="412" width="34" height="70" rx="5" fill="#2a1c26" />
        <path d="M391 424 h16 M391 434 h22" stroke="#ff8a4c" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
        <rect x="391" y="445" width="22" height="12" rx="3" fill="#ff3b47" />
        <rect x="391" y="462" width="22" height="12" rx="3" fill="#5a3d4a" />
      </g>
      <g className="bird">
        <path d="M96 74 C90 52 76 34 58 22 C66 40 70 56 78 78Z" fill="#a8141f" />
        <path d="M60 86 L16 90 L26 99 L14 108 L30 108 L22 118 L64 97Z" fill="#a8141f" />
        <path d="M56 88 C60 70 84 62 108 64 C126 66 140 76 136 90 C130 104 102 110 82 106 C68 103 58 97 56 88Z" fill="#ff3b47" />
        <path d="M78 104 C98 110 124 106 135 93 C132 106 114 114 94 112Z" fill="#ffd2cf" />
        <circle cx="136" cy="64" r="17" fill="#ff3b47" />
        <path d="M151 59 L168 65 L151 71Z" fill="#ffb27d" />
        <circle cx="142" cy="61" r="3.6" fill="#1a1015" />
        <g className="wing">
          <path d="M84 80 C84 50 98 24 126 0 C125 11 124 16 134 21 C124 27 122 31 131 39 C120 42 118 47 124 56 C114 59 110 66 114 78Z" fill="#d3202f" />
          <path d="M91 74 C94 56 102 38 116 22 M99 74 C102 62 107 51 115 43" stroke="#ffb0aa" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </g>
        <path d="M98 108 L95 118 M108 108 L110 118" stroke="#ffb27d" strokeWidth="3" strokeLinecap="round" />
      </g>
      <g className="doc">
        <path d="M-21 -27 h28 l14 14 v41 h-42 z" fill="#ffffff" />
        <path d="M7 -27 v14 h14 z" fill="#ffb3ac" />
        <path d="M-13 -5 h26 M-13 5 h26 M-13 15 h16" stroke="#e3202f" strokeWidth="3.6" strokeLinecap="round" />
      </g>
      <g className="cloud">
        <path d="M416 212 C384 212 362 190 362 160 C362 131 383 110 411 108 C420 64 456 36 500 36 C545 36 580 64 589 106 C618 108 640 131 640 160 C640 190 617 212 586 212 Z" fill="url(#scene-cl)" />
      </g>
      <circle data-live className="ring" cx="500" cy="144" r="58" fill="none" stroke="#ff3b47" strokeWidth="5" opacity="0" />
      <g className="lock">
        <g className="shackle">
          <path d="M480 136 v-16 a20 20 0 0 1 40 0 v16" fill="none" stroke="#8f0a18" strokeWidth="9" strokeLinecap="round" />
        </g>
        <rect x="466" y="132" width="68" height="52" rx="11" fill="#e3202f" />
        <path d="M466 160 h68 v13 a11 11 0 0 1 -11 11 h-46 a11 11 0 0 1 -11 -11z" fill="#c01525" />
        <path d="M486 158 l10 10 l19 -20" fill="none" stroke="#fff" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
