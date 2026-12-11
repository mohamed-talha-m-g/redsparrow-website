import { useMemo } from 'react';
import usePrefersReducedMotion from '../usePrefersReducedMotion.js';

/* The red sparrow in flight, carrying a company file (drawn in a 200 x 160 box). */
export function FlyingSparrow(props) {
  return (
    <g {...props}>
      <path d="M96 74 C90 52 76 34 58 22 C66 40 70 56 78 78Z" fill="#a8141f" />
      <path d="M60 86 L16 90 L26 99 L14 108 L30 108 L22 118 L64 97Z" fill="#a8141f" />
      <path d="M56 88 C60 70 84 62 108 64 C126 66 140 76 136 90 C130 104 102 110 82 106 C68 103 58 97 56 88Z" fill="#ff3b47" />
      <path d="M78 104 C98 110 124 106 135 93 C132 106 114 114 94 112Z" fill="#ffd2cf" />
      <circle cx="136" cy="64" r="17" fill="#ff3b47" />
      <path d="M122 56 C127 46 142 44 150 52 C142 50 131 51 122 56Z" fill="#c81e2b" />
      <path d="M151 60 L166 65 L151 70Z" fill="#2b1a1c" />
      <circle cx="142" cy="61" r="3.4" fill="#1a1015" />
      <circle cx="143" cy="60" r="1.1" fill="#fff" />
      <g className="wing">
        <path d="M84 78 C84 50 98 24 126 4 C125 13 124 17 133 22 C124 27 122 31 130 39 C120 42 118 47 124 55 C114 58 110 64 114 74Z" fill="#e0313f" />
        <path d="M90 74 C93 56 101 38 116 22 M96 72 C100 60 106 50 114 42 M102 70 C105 64 108 60 112 56" stroke="#ffb0aa" strokeWidth="2" fill="none" strokeLinecap="round" opacity=".8" />
      </g>
      <path d="M98 108 L95 118 M108 108 L110 118" stroke="#2b1a1c" strokeWidth="2.6" strokeLinecap="round" />
      <g transform="rotate(-8 104 134)">
        <path d="M88 116 h24 l9 9 v30 h-33z" fill="#fff" />
        <path d="M112 116 v9 h9z" fill="#ffc9c4" />
        <path d="M93 132 h22 M93 140 h22 M93 148 h14" stroke="#ff8a8f" strokeWidth="2.6" />
      </g>
    </g>
  );
}

/* The sitting sparrow (drawn in a 100 x 100 box), used as a watermark. */
export function SittingSparrow({ className }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <path d="M33 61 L9 78 L13 84 L22 80 L19 88 L38 71Z" fill="#a8141f" />
      <path d="M30 62 C29 46 45 37 61 39 C74 41 83 51 79 64 C75 77 57 81 45 77 C38 75 31 70 30 62Z" fill="#ff3b47" />
      <path d="M50 76 C60 78 73 74 78 64 C77 72 68 80 56 80Z" fill="#ffd2cf" />
      <circle cx="69" cy="36" r="15" fill="#ff3b47" />
      <path d="M57 28 C61 20 74 19 80 26 C74 24 64 25 57 28Z" fill="#c81e2b" />
      <path d="M33 58 C38 47 52 45 63 49 C58 58 47 66 35 70Z" fill="#c81e2b" />
      <path d="M40 58 C46 54 53 53 58 54 M38 64 C44 60 50 59 55 60" stroke="#ffb0aa" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M83 32 L94 36 L83 40Z" fill="#2b1a1c" />
      <circle cx="74" cy="33" r="3.2" fill="#1a1015" />
      <circle cx="75" cy="32" r="1" fill="#fff" />
      <path d="M52 78 L50 88 M58 78 L60 88 M46 88 H54 M56 88 H64" stroke="#2b1a1c" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

const FLIGHT = 'M170 400 C230 340 270 320 330 300 S470 220 500 170';

/* Hero illustration: the sparrow carries files from the factory up to the locked cloud. */
export function HeroScene() {
  const reduced = usePrefersReducedMotion();
  const stars = useMemo(() => {
    let seed = 11;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    return Array.from({ length: 60 }, () => ({
      cx: (rnd() * 640).toFixed(1),
      cy: (rnd() * 360).toFixed(1),
      r: (rnd() * 1.4 + 0.4).toFixed(2),
      o: (rnd() * 0.5 + 0.15).toFixed(2),
    }));
  }, []);

  return (
    <div className="scene" role="img" aria-label="A red sparrow carries a company file from a factory up to a locked cloud">
      <svg viewBox="0 0 640 540" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id="hs-glow">
            <stop offset="0" stopColor="#ff3b47" stopOpacity=".55" />
            <stop offset="1" stopColor="#ff3b47" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hs-cloud" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#ffd9d4" />
          </linearGradient>
          <linearGradient id="hs-fac" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2c2029" />
            <stop offset="1" stopColor="#15101a" />
          </linearGradient>
          <linearGradient id="hs-fx">
            <stop offset="0" stopColor="#000" />
            <stop offset=".12" stopColor="#fff" />
            <stop offset=".88" stopColor="#fff" />
            <stop offset="1" stopColor="#000" />
          </linearGradient>
          <mask id="hs-fade">
            <rect width="640" height="540" fill="url(#hs-fx)" />
          </mask>
          <linearGradient id="hs-hill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#231a22" />
            <stop offset="1" stopColor="#0d0b10" />
          </linearGradient>
          <path id="hs-flight" d={FLIGHT} />
          <g id="hs-file">
            <path d="M-8 -10h12l5 5v15H-8z" fill="#ffd2cf" />
            <path d="M4 -10v5h5z" fill="#ff8a8f" />
          </g>
        </defs>

        <g>
          {stars.map((s, i) => (
            <circle key={i} cx={s.cx} cy={s.cy} r={s.r} fill="#fff" opacity={s.o} className={i % 7 === 0 ? 'twinkle' : undefined} />
          ))}
        </g>
        <circle className="glow" cx="505" cy="130" r="170" fill="url(#hs-glow)" />
        <path className="flight" d={FLIGHT} stroke="#ff8a4c" strokeWidth="3" fill="none" strokeLinecap="round" />

        {reduced ? (
          <g opacity=".85">
            <use href="#hs-file" transform="translate(214 362) rotate(-20)" />
            <use href="#hs-file" transform="translate(270 326) rotate(-14) scale(.85)" />
          </g>
        ) : (
          [0, 1.2, 2.4].map((begin) => (
            <use key={begin} href="#hs-file" opacity="0">
              <animateMotion dur="3.6s" begin={`${begin}s`} repeatCount="indefinite" rotate="auto" keyPoints="0;1" keyTimes="0;1" calcMode="linear">
                <mpath href="#hs-flight" />
              </animateMotion>
              <animate attributeName="opacity" dur="3.6s" begin={`${begin}s`} repeatCount="indefinite" values="0;.95;.95;0" keyTimes="0;.15;.8;1" />
            </use>
          ))
        )}

        <g className="cloud">
          <ellipse cx="505" cy="196" rx="118" ry="12" fill="#000" opacity=".35" />
          <circle cx="440" cy="150" r="46" fill="url(#hs-cloud)" />
          <circle cx="505" cy="112" r="66" fill="url(#hs-cloud)" />
          <circle cx="574" cy="150" r="44" fill="url(#hs-cloud)" />
          <rect x="398" y="140" width="220" height="52" rx="26" fill="url(#hs-cloud)" />
          <path d="M505 104 l36 13 v26 c0 24-16 38-36 46 c-20-8-36-22-36-46 v-26z" fill="#ff3b47" />
          <path d="M505 104 l36 13 v26 c0 24-16 38-36 46z" fill="#c81e2b" />
          <rect x="491" y="140" width="28" height="22" rx="4" fill="#fff" />
          <path d="M497 140 v-7 a8 8 0 0 1 16 0 v7" stroke="#fff" strokeWidth="4.5" fill="none" />
          <circle cx="505" cy="150" r="3.4" fill="#c81e2b" />
        </g>

        <path d="M0 470 C90 440 170 456 260 446 C360 434 460 452 560 440 C600 436 625 440 640 438 V540 H0Z" fill="url(#hs-hill)" mask="url(#hs-fade)" />
        <g>
          <rect x="196" y="352" width="22" height="78" fill="#2c2029" />
          <rect x="196" y="352" width="22" height="6" fill="#43323f" />
          <path d="M30 540 V430 L64 402 V430 L110 402 V430 L156 402 V430 L202 402 V430 L248 402 V540Z" fill="url(#hs-fac)" />
          <path d="M18 430 L64 402 V408 L22 434Z M64 430 L110 402 V408 L68 434Z M110 430 L156 402 V408 L114 434Z M156 430 L202 402 V408 L160 434Z M202 430 L248 402 V408 L206 434Z" fill="#4a3542" />
          <g fill="#ff8a4c" className="windows">
            <rect x="38" y="456" width="20" height="15" rx="2" />
            <rect x="84" y="456" width="20" height="15" rx="2" opacity=".55" />
            <rect x="130" y="456" width="20" height="15" rx="2" />
            <rect x="176" y="456" width="20" height="15" rx="2" opacity=".8" />
            <rect x="220" y="456" width="16" height="15" rx="2" opacity=".5" />
          </g>
          <g fill="#ff8a4c" opacity=".35">
            <rect x="38" y="490" width="20" height="15" rx="2" />
            <rect x="130" y="490" width="20" height="15" rx="2" />
          </g>
        </g>

        <g className="bird">
          <FlyingSparrow transform="translate(275 200) scale(.75)" />
        </g>
      </svg>
    </div>
  );
}
