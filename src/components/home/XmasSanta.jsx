// Christmas only (Home.jsx, top of the order summary): a little snowy night scene inside the card.
// Santa pops out of a snowdrift and waves, snow falls, and he says something in a speech bubble;
// the lines take turns every few seconds. It sits inside the card, so the sticky event banner can
// never cover it. Styles: event-banner.css (xs-*). Santa is drawn inline so his arm can wave.
// The lines only take turns while the card is on screen and the tab is in front, and not at all
// for people who asked their system for reduced motion (they keep the first line).
import React from 'react';
import { useReducedMotion } from './xmasBurst';

const LINES = [
  'Even I need a duo for ranked.',
  'Naughty list? Not with a duo like this.',
  'The elves are busy. Your teammate isn’t.',
  'Rudolph mains support. Who do you main?',
  'Queue up, the sleigh leaves at midnight.',
];
// how long each line stays, in ms
const EVERY = 6000;
// falling snow: [left %, delay s, size px, duration s]
const FLAKES = [
  [6, 0, 3, 5],
  [18, 1.8, 2, 6],
  [31, 0.7, 3, 4.6],
  [44, 2.6, 2, 5.6],
  [57, 1.2, 3, 5.2],
  [69, 3.1, 2, 6.2],
  [81, 0.4, 3, 4.8],
  [92, 2.2, 2, 5.8],
];

function Santa() {
  return (
    <svg className="xs-santa" viewBox="0 0 120 100" aria-hidden="true">
      <defs>
        <linearGradient id="xs-red" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff4f63" />
          <stop offset="1" stopColor="#c3142f" />
        </linearGradient>
        <radialGradient id="xs-skin" cx=".45" cy=".4" r=".7">
          <stop offset="0" stopColor="#ffd9bf" />
          <stop offset="1" stopColor="#f0ad8a" />
        </radialGradient>
        <linearGradient id="xs-fur" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e4def2" />
        </linearGradient>
      </defs>
      {/* waving arm, behind the body: sleeve, fur cuff and glove, swinging from the shoulder */}
      <g className="xs-arm">
        <path
          d="M84 78 C90 70 95 60 98 48"
          stroke="url(#xs-red)"
          strokeWidth="13"
          strokeLinecap="round"
          fill="none"
        />
        <rect
          x="91"
          y="40"
          width="15"
          height="7"
          rx="3.5"
          fill="url(#xs-fur)"
          transform="rotate(14 98 43)"
        />
        <path
          d="M95 40 C93 33 95 27 99 26 C101 25.5 102 27 101.5 29 L103 23.5 C103.6 21.6 106.4 22 106.2 24.2 L105.6 29 L108 25.5 C109 24 111.4 25.2 110.6 27 L108 33 C110.5 31.5 112.6 33.6 111 35.5 C108 39 104 41.5 99 41.5 Z"
          fill="url(#xs-fur)"
        />
      </g>
      {/* shoulders, cut where the snowdrift covers him */}
      <path
        d="M26 100 C27 82 41 74 58 74 C75 74 89 82 90 100 Z"
        fill="url(#xs-red)"
      />
      <path
        d="M58 74 C75 74 89 82 90 100 H72 C72 88 67 78 58 76 Z"
        fill="#8f0c22"
        opacity=".3"
      />
      {/* hat flopping to the left, pompom hanging */}
      <path
        d="M85 30 C84 12 70 1 52 2 C36 3 24 11 19 26 C17 33 20 40 23 43 L27 31 C30 23 36 19 42 20 L34 37 Z"
        fill="url(#xs-red)"
      />
      <circle cx="23" cy="47" r="8" fill="url(#xs-fur)" />
      <circle cx="20.5" cy="44.5" r="2.4" fill="#ffffff" />
      {/* face */}
      <ellipse cx="58" cy="46" rx="21" ry="19" fill="url(#xs-skin)" />
      <rect x="31" y="27" width="55" height="12" rx="6" fill="url(#xs-fur)" />
      {/* happy closed eyes, white brows, rosy cheeks */}
      <path
        d="M47 48.5 Q50.5 44.5 54 48.5 M62 48.5 Q65.5 44.5 69 48.5"
        stroke="#3a2340"
        strokeWidth="2.4"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M45.5 43 Q50 40.5 54.5 42.5 M61.5 42.5 Q66 40.5 70.5 43"
        stroke="#ffffff"
        strokeWidth="2.6"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="45" cy="54" r="3.6" fill="#ff8a8a" opacity=".55" />
      <circle cx="71" cy="54" r="3.6" fill="#ff8a8a" opacity=".55" />
      {/* beard, moustache, nose, laughing mouth */}
      <path
        d="M36 52 C36 68 46 82 58 84 C70 82 80 68 80 52 C76 58 70 60 66 59 C62 62 54 62 50 59 C46 60 40 58 36 52 Z"
        fill="url(#xs-fur)"
      />
      <path
        d="M42 66 C46 74 52 79 58 80 M74 66 C70 74 64 79 58 80"
        stroke="#d9d1ea"
        strokeWidth="1.4"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M58 58 C52 53 44 54 41 59 C47 61 53 61 58 59 C63 61 69 61 75 59 C72 54 64 53 58 58 Z"
        fill="#ffffff"
      />
      <ellipse cx="58" cy="53.5" rx="4.6" ry="4" fill="#f2907a" />
      <ellipse
        cx="56.6"
        cy="52.2"
        rx="1.4"
        ry="1"
        fill="#ffffff"
        opacity=".7"
      />
      <path className="xs-mouth" d="M53 62.5 Q58 69 63 62.5 Z" fill="#7a2338" />
    </svg>
  );
}

export default function XmasSanta() {
  // the first line is the same on the server and in the browser; the rest take turns after
  const [at, setAt] = React.useState(0);
  const [inView, setInView] = React.useState(false);
  const root = React.useRef(null);
  React.useEffect(() => {
    const el = root.current;
    const IO = globalThis.IntersectionObserver;
    if (!el || !IO) return setInView(true);
    const io = new IO(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const still = useReducedMotion();
  React.useEffect(() => {
    const el = root.current;
    if (!inView || still || !el) return undefined;
    const { document } = globalThis;
    const IO = globalThis.IntersectionObserver;
    let t = 0;
    let onScreen = !IO;
    const run = () => {
      clearInterval(t);
      t = 0;
      if (onScreen && !document.hidden)
        t = setInterval(() => setAt((i) => (i + 1) % LINES.length), EVERY);
    };
    const io = IO
      ? new IO(([e]) => {
          onScreen = e.isIntersecting;
          run();
        })
      : null;
    io?.observe(el);
    document.addEventListener('visibilitychange', run);
    run();
    return () => {
      clearInterval(t);
      io?.disconnect();
      document.removeEventListener('visibilitychange', run);
    };
  }, [inView, still]);
  return (
    <div ref={root} className={'xs' + (inView ? ' is-in' : '')}>
      <span className="xs-snow" aria-hidden="true">
        {FLAKES.map(([left, delay, size, dur]) => (
          <i
            key={left}
            style={{
              left: left + '%',
              width: size + 'px',
              height: size + 'px',
              animationDelay: delay + 's',
              animationDuration: dur + 's',
            }}
          />
        ))}
      </span>
      <Santa />
      <span className="xs-drift" aria-hidden="true" />
      <p className="xs-bubble" key={at}>
        <b>Ho ho ho!</b> {LINES[at]}
      </p>
    </div>
  );
}
