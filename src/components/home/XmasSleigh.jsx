// Santa's sleigh for the Christmas hero (XmasSceneFx.jsx), painted in colour with soft shading and
// no outlines: a red sleigh with gold trim and runners, Santa in his suit and hat with a sack of
// presents, and two reindeer in red harnesses with gold bells pulling it, Rudolph in front with his
// glowing nose. Drawn inline so the reindeer can gallop (their legs swing) and bob on their own
// beat. Styles: event-banner.css (xsl-*).
import React from 'react';

export default function XmasSleigh() {
  return (
    <svg className="xsl" aria-hidden="true" viewBox="0 -8 190 48">
      <defs>
        <radialGradient id="xsl-ng">
          <stop offset="0" stopColor="#ff6b6b" stopOpacity=".95" />
          <stop offset="1" stopColor="#ff2d2d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="xsl-fur" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b77646" />
          <stop offset="1" stopColor="#7a4425" />
        </linearGradient>
        <linearGradient id="xsl-antler" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4dcb4" />
          <stop offset="1" stopColor="#c89a64" />
        </linearGradient>
        <linearGradient id="xsl-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff0b0" />
          <stop offset=".5" stopColor="#ffcf4a" />
          <stop offset="1" stopColor="#d68f0c" />
        </linearGradient>
        <linearGradient id="xsl-red" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff5468" />
          <stop offset="1" stopColor="#b8112d" />
        </linearGradient>
        <linearGradient id="xsl-sled" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff4a5f" />
          <stop offset=".6" stopColor="#c8132f" />
          <stop offset="1" stopColor="#8f0b22" />
        </linearGradient>
        <linearGradient id="xsl-sack" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a678ff" />
          <stop offset="1" stopColor="#5b33c4" />
        </linearGradient>
        <radialGradient id="xsl-skin" cx=".4" cy=".35" r=".7">
          <stop offset="0" stopColor="#ffdcc4" />
          <stop offset="1" stopColor="#eda988" />
        </radialGradient>
      </defs>
      <g>
        <path
          d="M37.6 19.6 C60 22 85 25 107 24.6 M107 24.6 C125 23.8 145 22 160 21"
          fill="none"
          stroke="#ffd24a"
          strokeWidth=".6"
          opacity=".9"
        />
        <g className="xsl-sleigh" transform="translate(0 8)">
          <path
            d="M7.4 13 C5.2 8.4 6.2 2.6 10.2 0.6 C11.2 0 11.8 -1 11.6 -2 C13 -1.6 13.8 -0.6 13.6 0.6 C16.8 2.6 17.2 8.4 16 13 Z"
            fill="url(#xsl-sack)"
          />
          <rect
            x="8.2"
            y="-0.4"
            width="4.6"
            height="4.2"
            rx=".6"
            fill="#3fc97a"
            transform="rotate(-12 10.5 1.7)"
          />
          <rect
            x="10"
            y="-0.6"
            width="1"
            height="4.4"
            fill="#ffd24a"
            stroke="none"
            transform="rotate(-12 10.5 1.7)"
          />
          <path
            d="M11.2 3 C12.6 2.6 14 3.4 14.2 4.8"
            fill="none"
            stroke="#5a2a14"
            strokeWidth=".7"
            strokeLinecap="round"
          />
          <path
            d="M14 13 C14 7.4 17.8 3.8 22.6 3.8 C27.2 3.8 30.8 7.4 30.8 13 Z"
            fill="url(#xsl-red)"
          />
          <path
            d="M22.6 3.8 C21.8 7 22 10 22.8 13 L24.4 13 C23.8 10 23.8 7 24.4 4 Z"
            fill="#fff"
            stroke="none"
            opacity=".95"
          />
          <path
            d="M14.6 10.8 L30.4 10.8 L30.7 12.4 L14.3 12.4 Z"
            fill="#2b1a10"
            stroke="none"
          />
          <rect
            x="21.4"
            y="10.6"
            width="2.4"
            height="2"
            rx=".4"
            fill="url(#xsl-gold)"
            stroke="none"
          />
          <circle cx="24.6" cy="1.5" r="2.7" fill="url(#xsl-skin)" />
          <path
            d="M21.8 1.6 C21.8 5.4 23.6 7.2 26 6.8 C28 6.2 28.4 3.6 27.6 1.8 C26 2.6 23.4 2.6 21.8 1.6 Z"
            fill="#fff"
          />
          <circle cx="26.4" cy="1.2" r=".45" fill="#2b1a10" stroke="none" />
          <circle
            cx="27.3"
            cy="2.4"
            r=".55"
            fill="#ff8f8f"
            stroke="none"
            opacity=".8"
          />
          <path
            d="M21.6 0.2 L27.8 -0.2 C27.4 -3 25.2 -4.6 22.4 -4.4 C20.2 -4.2 18.4 -3 17.2 -1.2 C18.8 -1.4 20.4 -1 21.6 0.2 Z"
            fill="url(#xsl-red)"
          />
          <path
            d="M21 -0.6 L28.2 -1 C28.6 -0.2 28.6 0.6 28.2 1.2 L21 1.6 C20.6 0.8 20.6 0 21 -0.6 Z"
            fill="#fff"
          />
          <circle cx="16.4" cy="-1.1" r="1.5" fill="#fff" />
          <path
            d="M28.4 8 C31.6 8.6 34.6 10 37.4 11.6"
            fill="none"
            stroke="url(#xsl-red)"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <circle cx="37.8" cy="11.9" r="1.3" fill="#2b1a10" />
          <path
            d="M2 6 C1 2 4 0 7 1.5 C9 2.6 9.6 5.6 9.4 9 L9.2 13 L34 13 C38 13 40.6 11.4 42 8.6 C42.8 7 44.6 6.8 45.4 8.2 C46.2 9.8 45.6 12 44 14.4 C41.6 18 37.6 20.4 31 20.4 L10 20.4 C5.4 20.4 2.6 17.6 2.2 13 Z"
            fill="url(#xsl-sled)"
          />
          <path
            d="M2.2 13 C2.6 17.6 5.4 20.4 10 20.4 L31 20.4 C37.6 20.4 41.6 18 44 14.4 C40 17 36 18.2 30 18.2 L10 18.2 C6 18.2 3.4 16.4 2.2 13 Z"
            fill="#6d0718"
            opacity=".45"
          />
          <path
            d="M10.6 14.4 L33 14.4 C36.6 14.4 39.4 13 41 10.6"
            fill="none"
            stroke="#fff"
            strokeWidth=".6"
            strokeLinecap="round"
            opacity=".35"
          />
          <path
            d="M10 16.6 L33 16.6 C37 16.6 40 15 41.8 12.2"
            fill="none"
            stroke="url(#xsl-gold)"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M3.6 6.4 C3.4 4 5 2.8 6.6 3.4"
            fill="none"
            stroke="#fff"
            strokeWidth=".7"
            strokeLinecap="round"
            opacity=".6"
          />
          <path
            d="M9 20 L8 28.4 M33 20 L33.6 28.4"
            fill="none"
            stroke="#c98d12"
            strokeWidth="1.6"
          />
          <path
            d="M0.6 24.6 C0.2 26.8 1.8 28 4.6 28 L40 28 C44.6 28 47.8 25.6 49.2 22 C49.8 20.6 51.6 20.6 51.8 22.2 C51.8 26.6 47 30 40.4 30 L4.4 30 C0.8 30 -1.2 27.6 -0.6 24.4 Z"
            fill="url(#xsl-gold)"
          />
        </g>
        <g
          className="xsl-deer xsl-deer-1"
          transform="translate(72 6) scale(0.86)"
        >
          <g className="xsl-bob">
            <g className="xsl-front">
              <path
                d="M37.75 23.75 L43.71 26.54 L49.70 27.39 L49.90 26.21 L44.29 25.06 L39.45 21.05Z"
                fill="#4a2814"
              />
              <circle
                cx="49.80"
                cy="26.80"
                r="1.05"
                fill="#2b1a10"
                stroke="none"
              />
            </g>
            <g className="xsl-hind">
              <path
                d="M18.27 21.40 L13.12 25.94 L5.91 27.16 L6.09 28.44 L13.68 27.66 L20.53 25.40Z"
                fill="#4a2814"
              />
              <circle
                cx="6.00"
                cy="27.80"
                r="1.05"
                fill="#2b1a10"
                stroke="none"
              />
            </g>
            <path
              d="M46.6 3.8 C45.8 1 44 -1.6 41.2 -3.4 M44.4 -0.6 C45.2 -2.4 45.2 -4 44.6 -5.6 M42.6 -2.4 C41.6 -3.2 40.4 -3.4 39.2 -3 M48.2 3.8 C48.4 1.2 49.6 -1.2 51.6 -2.8 M49.6 -0.6 C49 -2.2 48.8 -3.6 49.2 -5"
              fill="none"
              stroke="url(#xsl-antler)"
              strokeWidth="1.35"
              strokeLinecap="round"
            />
            <path
              d="M13 18.6 C11.6 17 10 16.6 8.8 17 C9.4 18.8 10.8 20.4 12.6 20.8 Z"
              fill="#fff4e6"
            />
            <path
              d="M12.5 19.5 C14 15.6 21 14.2 30 14.6 C34.5 14.8 37.6 14 39.6 12.4 C41.4 10.8 42.6 8.4 43.6 6 C44.2 4.6 45.4 3.6 47 3.6 C48.4 3.6 49.4 4.2 50.6 4.8 L55.6 6.6 C56.8 7 57 8.4 55.8 8.9 L51.2 9.8 C49.6 10.2 48.6 11.2 47.6 13 C46.4 15.6 44.6 19.2 42.6 21.6 C40.6 24 37.4 25.6 33 25.8 C27 26.2 20.6 26 16.8 25 C13.6 24.2 12 22 12.5 19.5 Z"
              fill="url(#xsl-fur)"
            />
            <path
              d="M17 24.6 C21 25.6 27 25.8 33 25.4 C37 25.2 40 23.8 42 21.6 C38 23 33 23.6 27 23.4 C22 23.2 19 23.4 17 24.6 Z"
              fill="#e9c79c"
              opacity=".85"
            />
            <path
              d="M42.6 21.6 C40.6 24 37.4 25.6 33 25.8 C27 26.2 20.6 26 16.8 25 C14.6 24.4 13.2 23 12.7 21.2 C17 23 26 23.4 33 23 C37 22.8 40 22.4 42.6 21.6 Z"
              fill="#4a2814"
              opacity=".28"
            />
            <path
              d="M51.2 6 L55.6 6.6 C56.8 7 57 8.4 55.8 8.9 L51.2 9.8 C50.6 8.6 50.6 7 51.2 6 Z"
              fill="#c99566"
              stroke="none"
            />
            <path
              d="M46.2 4.2 L43.4 1.8 C44.6 1.2 46 1.4 47.6 3.4 Z"
              fill="#8a5230"
            />
            <path
              d="M16 17.6 C21 15.8 29 15.6 35 15.8"
              fill="none"
              stroke="#e7b07c"
              strokeWidth=".8"
              strokeLinecap="round"
              opacity=".7"
            />
            <circle cx="48.6" cy="6.2" r=".75" fill="#1a0d08" stroke="none" />
            <circle cx="48.85" cy="5.95" r=".25" fill="#fff" stroke="none" />
            <path
              d="M41.4 9.6 C43.2 11.4 44.4 14 44.6 16.2"
              fill="none"
              stroke="#d81e3c"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="44.4" cy="16.8" r="1.25" fill="url(#xsl-gold)" />
            <path
              d="M21 15.4 C24 19 28 20.4 33 20.2"
              fill="none"
              stroke="#d81e3c"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <g className="xsl-front">
              <path
                d="M39.88 22.94 L45.99 24.82 L52.16 25.05 L52.24 23.75 L46.41 23.18 L41.32 19.86Z"
                fill="#6b3b1f"
              />
              <circle
                cx="52.20"
                cy="24.40"
                r="1.05"
                fill="#2b1a10"
                stroke="none"
              />
            </g>
            <g className="xsl-hind">
              <path
                d="M16.23 20.29 L10.79 24.27 L3.34 25.10 L3.46 26.50 L11.21 26.13 L18.17 24.91Z"
                fill="#6b3b1f"
              />
              <circle
                cx="3.40"
                cy="25.80"
                r="1.05"
                fill="#2b1a10"
                stroke="none"
              />
            </g>
            <circle cx="56.2" cy="7.6" r=".8" fill="#2b1a10" stroke="none" />
          </g>
        </g>
        <g
          className="xsl-deer xsl-deer-2"
          transform="translate(124 2) scale(0.9)"
        >
          <g className="xsl-bob">
            <g className="xsl-front">
              <path
                d="M37.75 23.75 L43.71 26.54 L49.70 27.39 L49.90 26.21 L44.29 25.06 L39.45 21.05Z"
                fill="#4a2814"
              />
              <circle
                cx="49.80"
                cy="26.80"
                r="1.05"
                fill="#2b1a10"
                stroke="none"
              />
            </g>
            <g className="xsl-hind">
              <path
                d="M18.27 21.40 L13.12 25.94 L5.91 27.16 L6.09 28.44 L13.68 27.66 L20.53 25.40Z"
                fill="#4a2814"
              />
              <circle
                cx="6.00"
                cy="27.80"
                r="1.05"
                fill="#2b1a10"
                stroke="none"
              />
            </g>
            <path
              d="M46.6 3.8 C45.8 1 44 -1.6 41.2 -3.4 M44.4 -0.6 C45.2 -2.4 45.2 -4 44.6 -5.6 M42.6 -2.4 C41.6 -3.2 40.4 -3.4 39.2 -3 M48.2 3.8 C48.4 1.2 49.6 -1.2 51.6 -2.8 M49.6 -0.6 C49 -2.2 48.8 -3.6 49.2 -5"
              fill="none"
              stroke="url(#xsl-antler)"
              strokeWidth="1.35"
              strokeLinecap="round"
            />
            <path
              d="M13 18.6 C11.6 17 10 16.6 8.8 17 C9.4 18.8 10.8 20.4 12.6 20.8 Z"
              fill="#fff4e6"
            />
            <path
              d="M12.5 19.5 C14 15.6 21 14.2 30 14.6 C34.5 14.8 37.6 14 39.6 12.4 C41.4 10.8 42.6 8.4 43.6 6 C44.2 4.6 45.4 3.6 47 3.6 C48.4 3.6 49.4 4.2 50.6 4.8 L55.6 6.6 C56.8 7 57 8.4 55.8 8.9 L51.2 9.8 C49.6 10.2 48.6 11.2 47.6 13 C46.4 15.6 44.6 19.2 42.6 21.6 C40.6 24 37.4 25.6 33 25.8 C27 26.2 20.6 26 16.8 25 C13.6 24.2 12 22 12.5 19.5 Z"
              fill="url(#xsl-fur)"
            />
            <path
              d="M17 24.6 C21 25.6 27 25.8 33 25.4 C37 25.2 40 23.8 42 21.6 C38 23 33 23.6 27 23.4 C22 23.2 19 23.4 17 24.6 Z"
              fill="#e9c79c"
              opacity=".85"
            />
            <path
              d="M42.6 21.6 C40.6 24 37.4 25.6 33 25.8 C27 26.2 20.6 26 16.8 25 C14.6 24.4 13.2 23 12.7 21.2 C17 23 26 23.4 33 23 C37 22.8 40 22.4 42.6 21.6 Z"
              fill="#4a2814"
              opacity=".28"
            />
            <path
              d="M51.2 6 L55.6 6.6 C56.8 7 57 8.4 55.8 8.9 L51.2 9.8 C50.6 8.6 50.6 7 51.2 6 Z"
              fill="#c99566"
              stroke="none"
            />
            <path
              d="M46.2 4.2 L43.4 1.8 C44.6 1.2 46 1.4 47.6 3.4 Z"
              fill="#8a5230"
            />
            <path
              d="M16 17.6 C21 15.8 29 15.6 35 15.8"
              fill="none"
              stroke="#e7b07c"
              strokeWidth=".8"
              strokeLinecap="round"
              opacity=".7"
            />
            <circle cx="48.6" cy="6.2" r=".75" fill="#1a0d08" stroke="none" />
            <circle cx="48.85" cy="5.95" r=".25" fill="#fff" stroke="none" />
            <path
              d="M41.4 9.6 C43.2 11.4 44.4 14 44.6 16.2"
              fill="none"
              stroke="#d81e3c"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="44.4" cy="16.8" r="1.25" fill="url(#xsl-gold)" />
            <path
              d="M21 15.4 C24 19 28 20.4 33 20.2"
              fill="none"
              stroke="#d81e3c"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <g className="xsl-front">
              <path
                d="M39.88 22.94 L45.99 24.82 L52.16 25.05 L52.24 23.75 L46.41 23.18 L41.32 19.86Z"
                fill="#6b3b1f"
              />
              <circle
                cx="52.20"
                cy="24.40"
                r="1.05"
                fill="#2b1a10"
                stroke="none"
              />
            </g>
            <g className="xsl-hind">
              <path
                d="M16.23 20.29 L10.79 24.27 L3.34 25.10 L3.46 26.50 L11.21 26.13 L18.17 24.91Z"
                fill="#6b3b1f"
              />
              <circle
                cx="3.40"
                cy="25.80"
                r="1.05"
                fill="#2b1a10"
                stroke="none"
              />
            </g>
            <circle
              className="nose-glow"
              cx="56.4"
              cy="7.7"
              r="4.2"
              fill="url(#xsl-ng)"
              stroke="none"
            />
            <circle cx="56.4" cy="7.7" r="1.35" fill="#ff3347" />
            <circle cx="56" cy="7.3" r=".4" fill="#fff" stroke="none" />
          </g>
        </g>
      </g>
    </svg>
  );
}
