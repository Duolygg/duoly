// Live session tracker (20261203100000): the row of steps, shared by the customer's order room
// (SessionTracker in MatchStage.jsx, also on the homepage preview) and the teammate desk, so both
// sides see the same thing. Drawn like QueueSteps: green when done, lilac for the one in progress.
import React from 'react';

const ACCENT = '#D6BBFF',
  GREEN = '#5EEAA8',
  DIM = '#8E84AB';

export const SESSION_TRACK = [
  ['accepted', 'Accepted', 'M20 6 9 17l-5-5'],
  [
    'launching',
    'Launching',
    'M6 11h4M8 9v4M15 12h.01M18 10h.01M17.3 5H6.7a4 4 0 0 0-4 3.6l-.9 7.2A3 3 0 0 0 4.8 19c1 0 1.9-.5 2.4-1.3L8.5 16h7l1.3 1.7a3 3 0 0 0 2.4 1.3 3 3 0 0 0 3-3.2l-.9-7.2A4 4 0 0 0 17.3 5Z',
  ],
  ['invite', 'Invite sent', 'M22 2 11 13M22 2l-7 20-4-9-9-4Z'],
  [
    'lobby',
    'In the lobby',
    'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8ZM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
  ],
];

export const trackIcon = (d, size, width = 2.4) => (
  <svg
    aria-hidden="true"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={width}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={d} />
  </svg>
);

/** reached: index of the last step reported (0 = Accepted); arrived: everyone is in the lobby. */
export function SessionStops({ reached, arrived }) {
  return (
    <>
      <style>
        {'@keyframes dlTrkFlow{0%{background-position:100% 0}100%{background-position:-100% 0}}' +
          '@keyframes dlTrkHalo{0%{box-shadow:0 0 0 0 rgba(214,187,255,.45)}100%{box-shadow:0 0 0 10px rgba(214,187,255,0)}}'}
      </style>
      <ol
        aria-label="Where your session stands"
        style={{
          listStyle: 'none',
          margin: '18px 0 0',
          padding: '0',
          display: 'grid',
          gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
        }}
      >
        {SESSION_TRACK.map(([id, label, path], i) => {
          const done = i < reached || (arrived && i === reached);
          const current = i === reached && !arrived;
          const coming = i === reached + 1 && !arrived;
          return (
            <li
              key={id}
              aria-current={i === reached ? 'step' : undefined}
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                fontSize: '12.5px',
                fontWeight: current ? '800' : '600',
                textAlign: 'center',
                color: done ? '#FFFFFF' : current ? ACCENT : DIM,
              }}
            >
              {i > 0 ? (
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: '15px',
                    right: 'calc(50% + 20px)',
                    left: 'calc(-50% + 20px)',
                    height: '2px',
                    borderRadius: '2px',
                    background:
                      i <= reached ? GREEN : 'rgba(196, 170, 255, .12)',
                  }}
                />
              ) : null}
              {/* the next stretch: lilac flowing toward the step that comes next */}
              {coming ? (
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: '15px',
                    right: 'calc(50% + 20px)',
                    left: 'calc(-50% + 20px)',
                    height: '2px',
                    borderRadius: '2px',
                    background:
                      'linear-gradient(90deg, transparent, ' +
                      ACCENT +
                      ', transparent)',
                    backgroundSize: '200% 100%',
                    animation: 'dlTrkFlow 1.4s linear infinite',
                  }}
                />
              ) : null}
              <span
                style={{
                  position: 'relative',
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: done
                    ? GREEN
                    : current
                      ? 'rgba(214, 187, 255, .16)'
                      : 'rgba(196, 170, 255, .06)',
                  border: current
                    ? '1.5px solid ' + ACCENT
                    : '1.5px solid ' + (done ? GREEN : 'transparent'),
                  color: done ? '#062A1B' : current ? ACCENT : DIM,
                  animation: current
                    ? 'dlTrkHalo 1.6s ease-out infinite'
                    : 'none',
                  transition: 'background .4s, color .4s',
                }}
              >
                {trackIcon(
                  done ? SESSION_TRACK[0][2] : path,
                  done ? 14 : 15,
                  done ? 3.2 : 2.2,
                )}
              </span>
              {label}
            </li>
          );
        })}
      </ol>
    </>
  );
}
