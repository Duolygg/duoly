// Checkout "session mood": four cards (Chill, Tryhard, Teach me, Just for fun). Each card has its
// own little scene on top: an illustrated backdrop (a night sky with an aurora, a blazing arena,
// a blueprint board, a party with spotlights) with Duoly's own illustration (MoodArt.jsx). Picking a card lights the scene up and
// sets it moving.
// Optional: tapping the picked card again clears it. The teammate sees the mood before accepting.
// Moods: shared/moods.jsx; styles: globals.css (mp-*).
import React from 'react';
import { MOODS, moodOf } from '../shared/moods';
import MoodArt, { MoodScene } from './MoodArt';

export default function MoodPicker({ value, onPick }) {
  const picked = moodOf(value);
  return (
    <div className="mp" role="group" aria-labelledby="mp-l">
      <div className="mp-head">
        <span id="mp-l" className="mp-label">
          Session mood{' '}
          <span className="mp-opt" style={{ color: '#80759C' }}>
            · optional
          </span>
        </span>
      </div>
      <div className="mp-grid">
        {MOODS.map((m) => {
          const on = m.id === value;
          return (
            <button
              key={m.id}
              type="button"
              className={'mp-card mp-' + m.id + (on ? ' is-on' : '')}
              aria-pressed={on ? 'true' : 'false'}
              onClick={() => onPick(on ? '' : m.id)}
              style={{ '--mc': m.color }}
            >
              <span className="mp-scene" aria-hidden="true">
                <MoodScene id={m.id} />
                <span className="mp-ico">
                  <MoodArt id={m.id} size={68} />
                </span>
              </span>
              <span className="mp-name">{m.name}</span>
              <span className="mp-line">{m.line}</span>
              <span className="mp-check" aria-hidden="true">
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              </span>
            </button>
          );
        })}
      </div>
      <p
        className="mp-note"
        aria-live="polite"
        key={value || 'none'}
        style={picked ? { '--mc': picked.color } : undefined}
      >
        {picked ? (
          <>
            <b>{picked.name}</b> it is. Your teammate sees this before they
            accept.
          </>
        ) : (
          'Tell your teammate the vibe you’re after. Skip it and anything goes.'
        )}
      </p>
    </div>
  );
}
