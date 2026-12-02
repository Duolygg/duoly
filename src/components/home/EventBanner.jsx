// The seasonal event banner at the top of the homepage (src/contracts/events.ts): the event's
// name, its code with a copy button, what it gives and a live countdown to the end. Each event
// has its own look (event-banner.css, linked by pages/index.astro). It renders nothing outside an
// event. The code is typed in the checkout's code box; the server checks it again there.
// It sticks under the header at full size while you scroll down the page.
import React from 'react';
import { xmasBurst, xmasHover } from './xmasBurst';
import {
  EVENT_MAX_USES,
  EVENT_PERCENT,
  liveEvent,
} from '../../contracts/events';

// each event's own drawn icon (public/assets/events/icons/<id>.svg)
const icon = (id) => '/assets/events/icons/' + id + '.svg';
// the small shapes drifting across each banner
const GLYPH = {
  christmas: '❄',
  newyear: '✦',
  valentine: '♥',
  easter: '✿',
  halloween: '✶',
  blackfriday: '%',
};
// fixed positions, delays and sizes, so the server and the browser draw the same banner
const PARTICLES = [
  [4, 0, 14],
  [13, 2.4, 10],
  [22, 1.1, 16],
  [31, 3.6, 11],
  [42, 0.6, 13],
  [53, 2.9, 9],
  [61, 1.7, 15],
  [70, 4.2, 10],
  [79, 0.3, 12],
  [88, 2.1, 14],
  [96, 3.3, 9],
];

const pad = (n) => String(n).padStart(2, '0');

// [value, label] of the four countdown boxes for `left` ms
const clockUnits = (left) => [
  [pad(Math.floor(left / 86400000)), 'days'],
  [pad(Math.floor(left / 3600000) % 24), 'hours'],
  [pad(Math.floor(left / 60000) % 60), 'min'],
  [pad(Math.floor(left / 1000) % 60), 'sec'],
];

// The countdown keeps ticking before this component's script has loaded thanks to a small
// inline script in pages/index.astro; it stops once data-live is set below.
export default function EventBanner() {
  // which event is live is the same on the server and in the browser; the countdown is drawn on
  // the server and kept ticking by the inline script in pages/index.astro until this component's
  // own timer takes over
  const live = React.useMemo(() => liveEvent(), []);
  const [now, setNow] = React.useState(() => Date.now());
  const clock = React.useRef(null);
  const [copied, setCopied] = React.useState(false);
  React.useEffect(() => {
    if (!live) return undefined;
    setNow(Date.now());
    // tells the inline ticker to stop: from here on React keeps the digits
    if (clock.current) clock.current.setAttribute('data-live', '1');
    const timer = setInterval(() => setNow(Date.now()), 1000);
    // at Christmas, ice crystals drift off buttons and cards on hover, page-wide (xmasBurst.js)
    const stopHover = xmasHover();
    return () => {
      clearInterval(timer);
      stopHover();
    };
  }, [live]);
  if (!live || now >= live.endsAt) return null;
  const { event } = live;
  const units = clockUnits(Math.max(0, live.endsAt - now));
  const copy = async (e) => {
    // at Christmas the button bursts into snowflakes
    xmasBurst(e && e.currentTarget);
    try {
      await navigator.clipboard.writeText(event.code);
    } catch (err) {
      // older browsers: select a hidden field and copy it
      const field = document.createElement('textarea');
      field.value = event.code;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      try {
        document.execCommand('copy');
      } catch (err2) {}
      field.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <aside
      className={'eb eb-' + event.id}
      aria-label={
        event.name +
        ' offer: ' +
        EVENT_PERCENT +
        '% off with code ' +
        event.code
      }
    >
      <div className="eb-fx" aria-hidden="true">
        {PARTICLES.map(([x, delay, size], i) => (
          <span
            key={i}
            style={{
              left: x + '%',
              animationDelay: delay + 's',
              fontSize: size + 'px',
            }}
          >
            {GLYPH[event.id]}
          </span>
        ))}
      </div>
      <div className="eb-in">
        <div className="eb-title">
          <span className="eb-icon" aria-hidden="true">
            <img src={icon(event.id)} alt="" width="34" height="34" />
          </span>
          <span>
            <span className="eb-name">
              {event.name} <em>· {EVENT_PERCENT}% off</em>
            </span>
            <span className="eb-tag">
              {event.tagline} Your next {EVENT_MAX_USES} orders, at checkout.
            </span>
          </span>
        </div>
        <div className="eb-code">
          <span className="eb-code-label">Code</span>
          <span className="eb-code-value">{event.code}</span>
          <button
            type="button"
            className="eb-copy"
            onClick={copy}
            aria-label={'Copy code ' + event.code}
          >
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
        <div
          ref={clock}
          className="eb-clock"
          role="timer"
          aria-label="Time left"
          data-ends={live.endsAt}
        >
          {units.map(([n, label], i) => (
            <React.Fragment key={label}>
              {i ? (
                <span className="eb-sep" aria-hidden="true">
                  :
                </span>
              ) : null}
              <span className="eb-unit">
                {/* the server's digits are a second or two older than the browser's */}
                <b suppressHydrationWarning>{n}</b>
                <small>{label}</small>
              </span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </aside>
  );
}
