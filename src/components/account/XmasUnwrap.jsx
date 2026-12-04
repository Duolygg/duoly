// Christmas only (MatchStage.jsx, used by the order room and the homepage's "Watch your order,
// live" preview): when a teammate accepts, a present sits on their card, wobbles, the lid pops
// off and the box falls away, and the teammate appears out of it in a puff of sparkles. It plays
// once per match and then gets out of the way. Styles: xmas-unwrap.css.
// People who asked their system for reduced motion just see the teammate, with no present.
import React from 'react';
import { useReducedMotion } from '../home/xmasBurst';
import './xmas-unwrap.css';

const SPARKS = [
  [-58, -46],
  [52, -52],
  [-70, 6],
  [68, 0],
  [-40, 48],
  [44, 44],
  [0, -70],
  [12, 62],
];

export default function XmasUnwrap() {
  // per-instance ids: several teammate cards can unwrap at once
  const id = 'xu' + React.useId().replace(/[^a-zA-Z0-9_-]/g, '');
  if (useReducedMotion()) return null;
  return (
    <div className="xu" aria-hidden="true">
      <span className="xu-glow" />
      <svg className="xu-gift" viewBox="0 0 48 48">
        <defs>
          <linearGradient id={id + '-b'} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ff5a7a" />
            <stop offset="1" stopColor="#c2174a" />
          </linearGradient>
          <linearGradient id={id + '-l'} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ff7a94" />
            <stop offset="1" stopColor="#d8245a" />
          </linearGradient>
          <linearGradient id={id + '-r'} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff1b8" />
            <stop offset=".5" stopColor="#ffd24a" />
            <stop offset="1" stopColor="#e8a010" />
          </linearGradient>
        </defs>
        <g className="xu-box">
          <rect
            x="9"
            y="23"
            width="30"
            height="21"
            rx="2.5"
            fill={'url(#' + id + '-b)'}
          />
          <rect
            x="9"
            y="23"
            width="30"
            height="4"
            fill="#8e0f36"
            opacity=".35"
          />
          <rect
            x="21"
            y="23"
            width="6"
            height="21"
            fill={'url(#' + id + '-r)'}
          />
          <path
            d="M30 23 V44 H36.5 C38 44 39 43 39 41.5 V23 Z"
            fill="#8e0f36"
            opacity=".25"
          />
        </g>
        <g className="xu-lid">
          <path
            d="M24 15 C19 8.5 11.5 7.5 11 12 C10.6 15.6 17 16.5 24 15 Z"
            fill={'url(#' + id + '-r)'}
            stroke="#d89208"
            strokeWidth=".8"
          />
          <path
            d="M24 15 C29 8.5 36.5 7.5 37 12 C37.4 15.6 31 16.5 24 15 Z"
            fill={'url(#' + id + '-r)'}
            stroke="#d89208"
            strokeWidth=".8"
          />
          <rect
            x="6.5"
            y="15.5"
            width="35"
            height="8.5"
            rx="2.5"
            fill={'url(#' + id + '-l)'}
          />
          <rect
            x="21"
            y="15.5"
            width="6"
            height="8.5"
            fill={'url(#' + id + '-r)'}
          />
          <path
            d="M9 18 C10 16.6 12 16.3 14 16.4"
            stroke="#fff"
            strokeWidth="1.4"
            strokeLinecap="round"
            fill="none"
            opacity=".7"
          />
          <circle
            cx="24"
            cy="15"
            r="2.6"
            fill={'url(#' + id + '-r)'}
            stroke="#d89208"
            strokeWidth=".8"
          />
        </g>
      </svg>
      {SPARKS.map(([x, y], i) => (
        <i
          key={i}
          className="xu-spark"
          style={{ '--x': x + 'px', '--y': y + 'px' }}
        >
          {i % 2 ? '✦' : '❄'}
        </i>
      ))}
    </div>
  );
}
