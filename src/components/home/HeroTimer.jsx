// Hero "match timer" under the headline: once, shortly after the page loads, a bar fills toward the
// 2:00 mark and flips from "Finding your duo…" to "Duo found". It shows the promise ("usually under
// 2 minutes", same as the FAQ) and no made-up match time. Pure CSS; styles: globals.css (ht-*).
// At Christmas (`xmas`) a gift pops out of the bar as it fills, wiggles and bursts open into
// sparkles (event-banner.css ht-gift; the drawn gift is public/assets/events/icons/gift.svg).
import React from 'react';

export default function HeroTimer({ xmas = false }) {
  return (
    <div
      className="ht"
      role="img"
      aria-label="Duos are usually matched in under 2 minutes"
    >
      <div className="ht-top">
        <span className="ht-state">
          <span className="ht-s1">
            <span className="ht-dot" />
            Finding your duo…
          </span>
          <span className="ht-s2">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 6L9 17l-5-5" />
            </svg>
            Duo found
          </span>
        </span>
        {/* colour: event-banner.css .ht-limit-ink (readable on the plain hero and the winter scene) */}
        <span className="ht-limit ht-limit-ink">2:00</span>
      </div>
      <div className="ht-track">
        <span className="ht-fill">
          {xmas ? (
            <span className="ht-gift" aria-hidden="true">
              <span className="ht-gift-box">
                <img
                  src="/assets/events/icons/gift.svg"
                  alt=""
                  width="24"
                  height="24"
                />
              </span>
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <span key={i} className={'ht-spark ht-spark-' + i}>
                  {i % 2 ? '✦' : '❄'}
                </span>
              ))}
            </span>
          ) : null}
        </span>
      </div>
    </div>
  );
}
