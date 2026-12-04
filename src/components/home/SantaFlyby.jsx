// The Santa easter egg (Christmas only, owner decisions 2026-12-02): on about one visit in eight,
// Santa's sleigh flies once across the hero's night sky at a random moment, and whoever catches
// it (a click or tap on the sleigh) gets the secret code SANTA15: 15% off one order, until the
// Christmas event ends (src/contracts/events.ts SECRET_CODES; the once-per-customer limit is
// checked at checkout). The flight only starts while its strip of sky is actually on screen and
// the tab is in front, so a lucky visitor really gets to see it. Styles: event-banner.css (xsf-*).
// People who asked their system for reduced motion never get the flight: he only exists as a
// moving target (his CSS flight is the whole egg), and a sleigh racing across the page is exactly
// what they opted out of. Everything else on the page works the same for them.
import React from 'react';
import { createPortal } from 'react-dom';
import XmasSleigh from './XmasSleigh';
import { prefersReducedMotion, xmasBurst } from './xmasBurst';
import { useCopy } from './useCopy';
import { SECRET_CODES, eventEndLabel } from '../../contracts/events';

// one visit in eight gets a flight
const CHANCE = 1 / 8;
// how long the visitor has to be looking at the sky before he comes, in ms
const MIN_WAIT = 6000;
const MAX_WAIT = 40000;
const SANTA = SECRET_CODES.find((s) => s.code === 'SANTA15');
const CAUGHT_KEY = 'duoly:santa-caught';
// a press that moves further than this is a scroll or a swipe, not a catch, in px
const TAP_SLOP = 10;
const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * What a key does inside the reward dialog: 'close' for Escape, the element Tab should move to
 * when it would leave the dialog (it wraps around, and pulls focus back in from outside), or null
 * to let the browser handle it. `items` are the dialog's focusable elements, in order.
 */
export function dialogKey(e, items, active) {
  if (e.key === 'Escape') return 'close';
  if (e.key !== 'Tab' || !items.length) return null;
  const first = items[0];
  const lastItem = items[items.length - 1];
  if (!items.includes(active)) return e.shiftKey ? lastItem : first;
  if (e.shiftKey && active === first) return lastItem;
  if (!e.shiftKey && active === lastItem) return first;
  return null;
}

/** Gives focus back to `el` after the dialog closes, if it is still on the page. */
export function restoreFocus(el) {
  if (!el || el.isConnected === false || typeof el.focus !== 'function')
    return false;
  el.focus({ preventScroll: true });
  return true;
}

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
  const [copied, copy] = useCopy(1800);
  const track = React.useRef(null);
  const dialog = React.useRef(null);
  const closeBtn = React.useRef(null);
  // what had focus before the dialog opened, to give it back on close
  const returnTo = React.useRef(null);

  React.useEffect(() => {
    const { document, location } = globalThis;
    // local testing: ?santa on localhost always sends him
    const forced =
      /^(localhost|127\.0\.0\.1)$/.test(location.hostname) &&
      new URLSearchParams(location.search).has('santa');
    if (!forced && prefersReducedMotion()) return undefined;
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

  // A real modal while it is open: focus moves in, Tab stays inside, Escape closes, and focus
  // goes back where it was on close.
  React.useEffect(() => {
    if (!open) return undefined;
    const { document } = globalThis;
    closeBtn.current?.focus();
    const onKey = (e) => {
      const box = dialog.current;
      if (!box) return;
      const items = Array.from(box.querySelectorAll(FOCUSABLE));
      const to = dialogKey(e, items, document.activeElement);
      if (!to) return;
      e.preventDefault();
      if (to === 'close') setOpen(null);
      else to.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      restoreFocus(returnTo.current);
      returnTo.current = null;
    };
  }, [open]);

  // Caught on the release of a press that stayed on him: he is moving, so the press is captured
  // and the release counts wherever it lands, as long as the pointer moved less than TAP_SLOP. A
  // phone user who starts scrolling over him is not catching him (the browser cancels the
  // pointer). Keyboard users get click (Enter or Space).
  const caught = React.useRef(false);
  const press = React.useRef(null);
  const catchSanta = (e) => {
    if (caught.current) return;
    caught.current = true;
    returnTo.current = globalThis.document.activeElement;
    xmasBurst(e.currentTarget);
    setFlying(false);
    const again = storage(true) === 'yes';
    storage(false, 'yes');
    setOpen(again ? 'again' : 'new');
  };

  const onPointerDown = (e) => {
    press.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch (err) {
      // no capture: the release still counts if it lands on him
    }
  };
  const onPointerUp = (e) => {
    const p = press.current;
    press.current = null;
    if (!p || p.id !== e.pointerId) return;
    if (Math.hypot(e.clientX - p.x, e.clientY - p.y) < TAP_SLOP) catchSanta(e);
  };
  const onClick = (e) => {
    // a mouse or touch press is handled on release; a click with no press is the keyboard
    if (e.detail === 0) catchSanta(e);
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
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => (press.current = null)}
            onClick={onClick}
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
                ref={dialog}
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
                    <button
                      type="button"
                      className="xsf-copy"
                      onClick={() => copy(SANTA.code)}
                    >
                      {copied ? 'Copied!' : 'Copy'}
                    </button>
                  </span>
                  <span className="xsf-ticket-terms">
                    {SANTA.percent}% off one order · until{' '}
                    {eventEndLabel(SANTA.event)}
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
