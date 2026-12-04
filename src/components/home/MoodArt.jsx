// Custom illustrated art for the checkout mood cards (MoodPicker.jsx): a cosy cocoa mug (Chill),
// a fired-up flame in a sweatband (Tryhard), a lightbulb in a graduation cap (Teach me) and a
// grinning gamepad in a party hat (Just for fun). Drawn on a 64 grid, shaded with gradients and
// highlights (no outlines). Parts with an mpa-* class move while the card is picked
// (globals.css). Gradient ids are fixed per mood: two copies on one page draw the same thing.
import React from 'react';

const INK = '#1A0B30';
// no outlines: shapes are shaded with gradients and highlights instead
const line = {};

function Chill() {
  return (
    <>
      <defs>
        <linearGradient id="mpa-chill-mug" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9DFBD2" />
          <stop offset="1" stopColor="#23B57C" />
        </linearGradient>
      </defs>
      <g
        className="mpa-steam"
        fill="none"
        stroke="#F2FFF9"
        strokeWidth="3"
        strokeLinecap="round"
        opacity=".9"
      >
        <path d="M24 17c-3-3 3-5 0-9" />
        <path d="M33 16c-3-3 3-5 0-9" />
      </g>
      <ellipse cx="31" cy="55" rx="23" ry="4.5" fill="#1C8A61" {...line} />
      <path
        d="M44 29h3a8 8 0 0 1 0 16h-3"
        fill="none"
        stroke="#4FD9A0"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M13 23h33v20c0 6-5 10-11 10H24c-6 0-11-4-11-10Z"
        fill="url(#mpa-chill-mug)"
        {...line}
      />
      <ellipse cx="29.5" cy="23.5" rx="16.5" ry="4" fill="#6A3A27" {...line} />
      <rect
        x="20"
        y="19.5"
        width="6"
        height="5"
        rx="1.6"
        fill="#FFF"
        {...line}
        strokeWidth="1.5"
        transform="rotate(-12 23 22)"
      />
      <rect
        x="29"
        y="18.5"
        width="6"
        height="5"
        rx="1.6"
        fill="#FFD9E8"
        {...line}
        strokeWidth="1.5"
        transform="rotate(10 32 21)"
      />
      <path
        d="M13.5 33h32"
        stroke="#FFFFFF"
        strokeOpacity=".45"
        strokeWidth="3"
      />
      <path
        d="M29.5 46.5c-4-2.6-6-5-6-7.2a3 3 0 0 1 6-.9 3 3 0 0 1 6 .9c0 2.2-2 4.6-6 7.2Z"
        fill="#FF7FA8"
      />
      <path
        d="M17.5 29v11"
        stroke="#FFFFFF"
        strokeOpacity=".65"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        className="mpa-twinkle"
        d="M53 12l1.3 3.2 3.2 1.3-3.2 1.3L53 21l-1.3-3.2-3.2-1.3 3.2-1.3Z"
        fill="#FFF6C9"
      />
    </>
  );
}

function Tryhard() {
  return (
    <>
      <defs>
        <linearGradient id="mpa-try-fire" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#FF3B3B" />
          <stop offset=".55" stopColor="#FF8A3C" />
          <stop offset="1" stopColor="#FFD35E" />
        </linearGradient>
      </defs>
      <g className="mpa-flame">
        <path
          d="M32 61C18 61 10 52 10 41c0-10 6-16 11-22 1 6 4 9 7 10-2-10 2-18 9-26 1 9 6 14 11 20 5 6 6 11 6 18 0 11-8 20-22 20Z"
          fill="url(#mpa-try-fire)"
          {...line}
        />
        <path
          d="M32 58c-7 0-11-4-11-10 0-4 2-7 5-10 1 3 3 5 5 5-1-5 1-9 5-13 1 5 4 8 6 11 2 3 2 5 2 7 0 6-5 10-12 10Z"
          fill="#FFE27A"
          opacity=".9"
        />
      </g>
      {/* sweatband with its ties flying */}
      <g className="mpa-ties" {...line} fill="#FFFFFF">
        <path d="M13 35 3 29l1 7Z" />
        <path d="M13 37 4 42l6 2Z" />
      </g>
      <path
        d="M11.5 33c13-5 28-5 41 0l-.5 6c-12-4-28-4-40 0Z"
        fill="#FFFFFF"
        {...line}
      />
      <path
        d="M12 36.3c12-4 28-4 40 0"
        stroke="#FF3B55"
        strokeWidth="2.2"
        fill="none"
      />
      <g stroke={INK} strokeWidth="2.8" strokeLinecap="round">
        <path d="M22 41.5l6 2" />
        <path d="M42 41.5l-6 2" />
      </g>
      <ellipse cx="26" cy="47" rx="2.4" ry="3" fill={INK} />
      <ellipse cx="38" cy="47" rx="2.4" ry="3" fill={INK} />
      <circle cx="26.8" cy="46" r=".9" fill="#FFF" />
      <circle cx="38.8" cy="46" r=".9" fill="#FFF" />
      <rect
        x="26"
        y="51.5"
        width="12"
        height="5.5"
        rx="2.4"
        fill="#FFF"
        {...line}
        strokeWidth="1.6"
      />
      <path
        d="M26.5 54.2h11M30 51.8v5M34 51.8v5"
        stroke={INK}
        strokeWidth="1.1"
      />
    </>
  );
}

function Teach() {
  return (
    <>
      <defs>
        <radialGradient id="mpa-teach-glass" cx=".45" cy=".55" r=".7">
          <stop offset="0" stopColor="#FFF7CF" />
          <stop offset=".5" stopColor="#B4E0FF" />
          <stop offset="1" stopColor="#4F98EA" />
        </radialGradient>
      </defs>
      <g
        className="mpa-rays"
        stroke="#FFE27A"
        strokeWidth="2.6"
        strokeLinecap="round"
      >
        <path d="M7 28h4M53 28h4M11 13l3 3M53 13l-3 3M11 43l3-3M53 43l-3-3" />
      </g>
      <path
        d="M24 44c-5-3-8-8-8-14a16 16 0 0 1 32 0c0 6-3 11-8 14l-1 4H25Z"
        fill="url(#mpa-teach-glass)"
        {...line}
      />
      <path
        className="mpa-filament"
        d="M26 37l3-5 3 5 3-5 3 5"
        fill="none"
        stroke="#FF9A3C"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21 26a11 11 0 0 1 6-8"
        fill="none"
        stroke="#FFF"
        strokeOpacity=".8"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <rect
        x="24.5"
        y="48"
        width="15"
        height="9"
        rx="2.5"
        fill="#9AA6C4"
        {...line}
      />
      <path d="M25 51.2h14M25 54.2h14" stroke="#6E7896" strokeWidth="1.4" />
      <path d="M29 57h6l-1 3h-4Z" fill="#5C6688" {...line} strokeWidth="1.6" />
      {/* graduation cap, tipped to one side */}
      <g className="mpa-cap" transform="rotate(-10 32 14)">
        <path d="M23 15v4c0 3 18 3 18 0v-4" fill="#2A1F4D" {...line} />
        <path d="M14 13 32 5l18 8-18 8Z" fill="#3A2C66" {...line} />
        <path
          d="M32 13l13 2v8"
          fill="none"
          stroke="#FFD36E"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle
          cx="45"
          cy="24.5"
          r="2.2"
          fill="#FFD36E"
          {...line}
          strokeWidth="1.4"
        />
        <circle cx="32" cy="13" r="1.8" fill="#FFD36E" />
      </g>
    </>
  );
}

function Fun() {
  return (
    <>
      <defs>
        <linearGradient id="mpa-fun-pad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FF9FDB" />
          <stop offset="1" stopColor="#DE2F98" />
        </linearGradient>
      </defs>
      <g className="mpa-bits">
        <rect
          x="6"
          y="10"
          width="4"
          height="2.4"
          rx="1"
          fill="#FFD36E"
          transform="rotate(30 8 11)"
        />
        <rect
          x="52"
          y="8"
          width="4"
          height="2.4"
          rx="1"
          fill="#7CC4FF"
          transform="rotate(-25 54 9)"
        />
        <circle cx="56" cy="22" r="1.8" fill="#5EEAA8" />
        <circle cx="10" cy="22" r="1.5" fill="#FF8A4C" />
      </g>
      <g className="mpa-pad">
        <path
          d="M15 27c-6 0-10 7-10 15 0 9 4 15 9 15 4 0 6-4 9-7h18c3 3 5 7 9 7 5 0 9-6 9-15 0-8-4-15-10-15Z"
          fill="url(#mpa-fun-pad)"
          {...line}
        />
        <path
          d="M14 36v8M10 40h8"
          stroke={INK}
          strokeWidth="3.4"
          strokeLinecap="round"
        />
        <circle
          cx="49"
          cy="36"
          r="2.4"
          fill="#FFD36E"
          {...line}
          strokeWidth="1.3"
        />
        <circle
          cx="54"
          cy="41"
          r="2.4"
          fill="#7CC4FF"
          {...line}
          strokeWidth="1.3"
        />
        <circle
          cx="44"
          cy="41"
          r="2.4"
          fill="#5EEAA8"
          {...line}
          strokeWidth="1.3"
        />
        <path
          d="M24 37.5c1-2.4 4-2.4 5 0M35 37.5c1-2.4 4-2.4 5 0"
          fill="none"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path d="M25.5 42h13c0 4-3 6.5-6.5 6.5s-6.5-2.5-6.5-6.5Z" fill={INK} />
        <path
          d="M28.5 46.6c1.8-1.6 5.2-1.6 7 0-1 1.2-2.2 1.8-3.5 1.8s-2.5-.6-3.5-1.8Z"
          fill="#FF7FA8"
        />
        <path
          d="M17 30c2-1.4 4-1.8 6-1.8"
          stroke="#FFF"
          strokeOpacity=".7"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
        {/* party hat */}
        <g transform="rotate(14 33 18)">
          <path d="M25 29 33 6l8 23Z" fill="#FFD36E" {...line} />
          <path
            d="M27.5 22 35 19.5M29.8 15.3l5.3-1.8"
            stroke="#7CC4FF"
            strokeWidth="2.6"
          />
          <path d="M25 29 33 6l8 23Z" fill="none" {...line} />
          <circle
            cx="33"
            cy="5.5"
            r="3"
            fill="#FF5FBF"
            {...line}
            strokeWidth="1.6"
          />
        </g>
      </g>
    </>
  );
}

const ART = { chill: Chill, tryhard: Tryhard, teach: Teach, fun: Fun };

export default function MoodArt({ id, size = 64 }) {
  const Art = ART[id];
  if (!Art) return null;
  return (
    <svg
      className={'mpa mpa-' + id}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
    >
      <Art />
    </svg>
  );
}

// The scene behind each mood's art: a small illustrated backdrop (240x84, cropped from the left on
// narrow cards). Parts with an mps-* class move while the card is picked (globals.css).
function ChillScene() {
  return (
    <>
      <defs>
        <linearGradient id="mps-chill-sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0F3D3E" />
          <stop offset=".6" stopColor="#14284A" />
          <stop offset="1" stopColor="#1C1744" />
        </linearGradient>
        <linearGradient id="mps-chill-aurora" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5EEAA8" stopOpacity="0" />
          <stop offset=".45" stopColor="#5EEAA8" stopOpacity=".55" />
          <stop offset="1" stopColor="#7CC4FF" stopOpacity="0" />
        </linearGradient>
        <filter id="mps-blur" x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      <rect width="240" height="84" fill="url(#mps-chill-sky)" />
      <g className="mps-aurora" filter="url(#mps-blur)">
        <path
          d="M40 40C80 10 120 50 160 22s60-6 90 10v14C210 30 190 30 160 40s-80 20-120 10Z"
          fill="url(#mps-chill-aurora)"
        />
        <path
          d="M70 58c40-24 70 4 110-14s50-4 70 4v10c-30-8-40-8-70 2s-70 14-110-2Z"
          fill="url(#mps-chill-aurora)"
          opacity=".6"
        />
      </g>
      <g className="mps-stars" fill="#E8FFF6">
        <circle cx="118" cy="14" r="1.2" />
        <circle cx="150" cy="9" r=".9" />
        <circle cx="176" cy="20" r="1.4" />
        <circle cx="132" cy="30" r=".8" />
        <circle cx="200" cy="12" r="1" />
        <circle cx="226" cy="28" r="1.2" />
        <circle cx="96" cy="24" r=".8" />
      </g>
      <path
        d="M214 10a9 9 0 1 0 9 13 7.5 7.5 0 0 1-9-13Z"
        fill="#F4FFE9"
        opacity=".9"
      />
      <path
        d="M0 84V70c30-8 50 2 80-4s50-12 80-4 50 6 80-2v24Z"
        fill="#0B2A2E"
      />
      <path d="M90 84c20-10 50-14 80-8s50 2 70-2v10Z" fill="#082024" />
    </>
  );
}

function TryhardScene() {
  return (
    <>
      <defs>
        <radialGradient id="mps-try-bg" cx=".85" cy="1.05" r="1">
          <stop offset="0" stopColor="#FF7A2E" />
          <stop offset=".35" stopColor="#B3262E" />
          <stop offset=".75" stopColor="#3A0F24" />
          <stop offset="1" stopColor="#1C0A20" />
        </radialGradient>
        <linearGradient id="mps-try-streak" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFD35E" stopOpacity="0" />
          <stop offset="1" stopColor="#FFD35E" stopOpacity=".7" />
        </linearGradient>
      </defs>
      <rect width="240" height="84" fill="url(#mps-try-bg)" />
      <g className="mps-streaks" fill="url(#mps-try-streak)">
        <rect x="90" y="16" width="70" height="2" rx="1" />
        <rect x="120" y="30" width="90" height="3" rx="1.5" />
        <rect x="100" y="46" width="60" height="2" rx="1" />
        <rect x="150" y="60" width="80" height="2.5" rx="1.2" />
        <rect x="80" y="70" width="50" height="1.5" rx=".8" />
      </g>
      <g fill="#FFE08A" opacity=".2">
        <path d="M196 26l10 16-10 16h8l10-16-10-16Z" />
        <path d="M212 26l10 16-10 16h8l10-16-10-16Z" />
      </g>
      <g className="mps-embers">
        <circle cx="128" cy="76" r="1.6" fill="#FFD35E" />
        <circle cx="168" cy="70" r="1.2" fill="#FF9A3C" />
        <circle cx="190" cy="78" r="2" fill="#FFD35E" />
        <circle cx="146" cy="60" r="1" fill="#FFE9A8" />
        <circle cx="214" cy="66" r="1.4" fill="#FF9A3C" />
        <circle cx="106" cy="66" r="1.1" fill="#FF9A3C" />
      </g>
    </>
  );
}

function TeachScene() {
  return (
    <>
      <defs>
        <linearGradient id="mps-teach-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#123064" />
          <stop offset="1" stopColor="#1A1A4C" />
        </linearGradient>
        <pattern
          id="mps-teach-grid"
          width="12"
          height="12"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M12 0H0V12"
            fill="none"
            stroke="#7CC4FF"
            strokeOpacity=".18"
            strokeWidth="1"
          />
        </pattern>
        <radialGradient id="mps-teach-spot" cx=".2" cy=".5" r=".55">
          <stop offset="0" stopColor="#FFE27A" stopOpacity=".28" />
          <stop offset="1" stopColor="#FFE27A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="240" height="84" fill="url(#mps-teach-bg)" />
      <rect
        className="mps-grid"
        x="-12"
        y="-12"
        width="264"
        height="108"
        fill="url(#mps-teach-grid)"
      />
      <rect width="240" height="84" fill="url(#mps-teach-spot)" />
      <g
        className="mps-doodles"
        fill="none"
        stroke="#DDF0FF"
        strokeOpacity=".5"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M104 62l14-26 14 26Z" />
        <circle cx="178" cy="24" r="9" />
        <path d="M178 24l6-4" />
        <path d="M150 62c4-8 10-8 14 0s10 8 14 0" />
        <path d="M206 50h14M213 43v14" />
        <path d="M128 18c2-5 9-5 9 0 0 4-5 4-5 8M132 31v.5" />
      </g>
      <text
        x="196"
        y="74"
        fill="#DDF0FF"
        fillOpacity=".45"
        fontSize="12"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        x²
      </text>
    </>
  );
}

function FunScene() {
  const bits = [
    [96, 14, '#FFD36E', 20],
    [118, 40, '#7CC4FF', -30],
    [140, 18, '#5EEAA8', 45],
    [160, 58, '#FFD36E', -15],
    [182, 30, '#FF8A4C', 30],
    [204, 66, '#7CC4FF', 60],
    [222, 20, '#5EEAA8', -40],
    [130, 70, '#FF9FDB', 10],
    [196, 10, '#FF9FDB', -20],
  ];
  return (
    <>
      <defs>
        <linearGradient id="mps-fun-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5A1248" />
          <stop offset="1" stopColor="#2A1150" />
        </linearGradient>
        <linearGradient id="mps-fun-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity=".35" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="240" height="84" fill="url(#mps-fun-bg)" />
      <g className="mps-beams" fill="url(#mps-fun-beam)">
        <path d="M150-4h10l40 92h-40Z" />
        <path d="M196-4h8l-6 92h-34Z" opacity=".7" />
      </g>
      <circle cx="176" cy="-2" r="10" fill="#FFE3F4" opacity=".55" />
      <g className="mps-confetti">
        {bits.map(([x, y, c, r]) => (
          <rect
            key={x}
            x={x}
            y={y}
            width="5"
            height="3"
            rx="1"
            fill={c}
            transform={'rotate(' + r + ' ' + x + ' ' + y + ')'}
          />
        ))}
      </g>
      <g fill="#FFF3FB">
        <path d="M108 54l1 2.4 2.4 1-2.4 1-1 2.4-1-2.4-2.4-1 2.4-1Z" />
        <path d="M228 44l1 2.4 2.4 1-2.4 1-1 2.4-1-2.4-2.4-1 2.4-1Z" />
      </g>
    </>
  );
}

const SCENES = {
  chill: ChillScene,
  tryhard: TryhardScene,
  teach: TeachScene,
  fun: FunScene,
};

export function MoodScene({ id }) {
  const Scene = SCENES[id];
  if (!Scene) return null;
  return (
    <svg
      className={'mps mps-' + id}
      viewBox="0 0 240 84"
      preserveAspectRatio="xMaxYMid slice"
      aria-hidden="true"
    >
      <Scene />
    </svg>
  );
}
