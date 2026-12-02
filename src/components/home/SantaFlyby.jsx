// The Santa easter egg (Christmas only, owner decisions 2026-12-02): on about one visit in eight,
// Santa's sleigh flies once across the hero's night sky at a random moment, and whoever catches
// it (a click or tap on the sleigh) gets the secret code SANTA15: 15% off one order, until the
// Christmas event ends (src/contracts/events.ts SECRET_CODES; the once-per-customer limit is
// checked at checkout). The flight only starts while its strip of sky is actually on screen and
// the tab is in front, so a lucky visitor really gets to see it. Styles: event-banner.css (xsf-*).
import React from 'react';
import { createPortal } from 'react-dom';
import XmasSleigh from './XmasSleigh';
import { xmasBurst } from './xmasBurst';
import { SECRET_CODES } from '../../contracts/events';

// one visit in eight gets a flight
const CHANCE = 1 / 8;
// how long the visitor has to be looking at the sky before he comes, in ms
const MIN_WAIT = 6000;
const MAX_WAIT = 40000;
const SANTA = SECRET_CODES.find((s) => s.code === 'SANTA15');
const CAUGHT_KEY = 'duoly:santa-caught';

function storage(get, value) {
  try {
    const store = globalThis.localStorage;
    if (!store) return null;
    if (get) return store.getItem(CAUGHT_KEY);
    store.setItem(CAUGHT_KEY, value);
  } catch (e) {
    // private mode and the like: the egg still works, it just won't remember
  }
  return null;
}

export default function SantaFlyby() {
  const [flying, setFlying] = React.useState(false);
  const [open, setOpen] = React.useState(null); // null | 'new' | 'again'
  const [copied, setCopied] = React.useState(false);
  const track = React.useRef(null);
  const closeBtn = React.useRef(null);

  React.useEffect(() => {
    const { document, location } = globalThis;
    // local testing: ?santa on localhost always sends him
    const forced =
      /^(localhost|127\.0\.0\.1)$/.test(location.hostname) &&
      new URLSearchParams(location.search).has('santa');
    if (!forced && Math.random() >= CHANCE) return undefined;
    const IO = globalThis.IntersectionObserver;
    const el = track.current;
    if (!el || !IO) return undefined;
    let timer = 0;
    let done = false;
    let visible = false;
    const wait = forced
      ? 1500
      : MIN_WAIT + Math.random() * (MAX_WAIT - MIN_WAIT);
    const arm = () => {
      clearTimeout(timer);
      if (done || !visible || document.hidden) return;
      timer = setTimeout(() => {
        if (done || !visible || document.hidden) return;
        done = true;
        setFlying(true);
      }, wait);
    };
    // the sky strip must be on screen, below the sticky header and banner
    const io = new IO(
      ([e]) => {
        visible = e.isIntersecting;
        arm();
      },
      { rootMargin: '-180px 0px -12% 0px' },
    );
    io.observe(el);
    const onVis = () => arm();
    document.addEventListener('visibilitychange', onVis);
    return () => {
      done = true;
      clearTimeout(timer);
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  React.useEffect(() => {
    if (!open) return undefined;
    closeBtn.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(null);
    };
    globalThis.document.addEventListener('keydown', onKey);
    return () => globalThis.document.removeEventListener('keydown', onKey);
  }, [open]);

  // Caught on pointerdown, not click: he is moving, and a click needs the press and the release on
  // him, which a quick flick or a tap on a phone can miss. Keyboard users still get click.
  const caught = React.useRef(false);
  const catchSanta = (e) => {
    if (caught.current) return;
    caught.current = true;
    xmasBurst(e.currentTarget);
    setFlying(false);
    const again = storage(true) === 'yes';
    storage(false, 'yes');
    setOpen(again ? 'again' : 'new');
  };

  const copy = async () => {
    try {
      await globalThis.navigator.clipboard.writeText(SANTA.code);
    } catch (err) {}
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const useNow = () => {
    setOpen(null);
    globalThis.document
      .getElementById('checkout')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (!SANTA) return null;
  return (
    <>
      <div className="xsf" aria-hidden={flying ? undefined : 'true'}>
        <span ref={track} className="xsf-track" />
        {flying ? (
          <button
            type="button"
            className="xsf-sleigh"
            onPointerDown={catchSanta}
            onClick={catchSanta}
            // he leaves when his flight ends; it pauses while the pointer is on him
            onAnimationEnd={(e) =>
              e.animationName === 'xsf-fly' && setFlying(false)
            }
            aria-label="Catch Santa’s sleigh"
          >
            <XmasSleigh />
          </button>
        ) : null}
      </div>
      {/* rendered on <body>, above the sticky header and banner (the hero is its own layer) */}
      {open
        ? createPortal(
            <div
              className="xsf-backdrop"
              onClick={(e) => e.target === e.currentTarget && setOpen(null)}
            >
              <div
                className="xsf-dialog"
                role="dialog"
                aria-modal="true"
                aria-labelledby="xsf-title"
              >
                {/* sparkles drifting around the card */}
                <span className="xsf-sparkles" aria-hidden="true">
                  {['✦', '✧', '❄', '✦', '✧', '❄'].map((g, i) => (
                    <i key={i}>{g}</i>
                  ))}
                </span>
                <span className="xsf-badge">
                  <span aria-hidden="true">★</span>{' '}
                  {open === 'again' ? 'Caught twice' : 'Rare find'}
                </span>
                <div className="xsf-art" aria-hidden="true">
                  <XmasSleigh />
                </div>
                <h2 id="xsf-title" className="xsf-title">
                  {open === 'again'
                    ? 'Santa again? Sharp eyes!'
                    : 'You caught Santa!'}
                </h2>
                <p className="xsf-text">
                  {open === 'again' ? (
                    <>
                      Twice! Here’s your secret code again. It works once per
                      account.
                    </>
                  ) : (
                    <>
                      Santa only flies by <b>once in a while</b>, and most
                      visitors never see him. You did. Here’s your{' '}
                      <b>exclusive {SANTA.percent}% off</b>.
                    </>
                  )}
                </p>
                {/* the code as a golden ticket */}
                <div className="xsf-ticket">
                  <span className="xsf-ticket-label">Your secret code</span>
                  <span className="xsf-code">
                    <span className="xsf-code-value">{SANTA.code}</span>
                    <button type="button" className="xsf-copy" onClick={copy}>
                      {copied ? 'Copied!' : 'Copy'}
                    </button>
                  </span>
                  <span className="xsf-ticket-terms">
                    {SANTA.percent}% off one order · until Dec 26
                  </span>
                </div>
                <p className="xsf-hint">
                  Not on any banner, anywhere. Keep it between us 🤫
                </p>
                <div className="xsf-actions">
                  <button
                    type="button"
                    className="xsf-primary"
                    onClick={useNow}
                  >
                    Use it now
                  </button>
                  <button
                    ref={closeBtn}
                    type="button"
                    className="xsf-close"
                    onClick={() => setOpen(null)}
                  >
                    Later
                  </button>
                </div>
              </div>
            </div>,
            globalThis.document.body,
          )
        : null}
    </>
  );
}
