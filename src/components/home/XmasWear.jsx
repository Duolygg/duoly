// Christmas only: a Santa hat and a striped scarf for a round mascot avatar. Put it inside the
// avatar's wrapper, which has to be position: relative; it renders nothing outside Christmas.
// Styles: event-banner.css (xw-*). The hat is the logo's (public/assets/brand/santa-hat.svg).
import React from 'react';
import { liveEvent } from '../../contracts/events';

export default function XmasWear() {
  if (liveEvent()?.event.id !== 'christmas') return null;
  return (
    <>
      <img
        className="xw-hat"
        src="/assets/brand/santa-hat.svg"
        alt=""
        aria-hidden="true"
      />
      <img
        className="xw-scarf"
        src="/assets/events/scarf.svg"
        alt=""
        aria-hidden="true"
      />
    </>
  );
}
