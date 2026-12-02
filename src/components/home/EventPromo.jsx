// The seasonal sale strip between "Choose your game" and the modes, while an event is on
// (src/contracts/events.ts): a big themed title on the left, what the code gives and the code
// itself on the right. Same idea as the bar at the top (EventBanner.jsx), placed where people
// are deciding what to book. Styles: event-banner.css (ep-*), linked by pages/index.astro.
import React from 'react';
import { xmasBurst } from './xmasBurst';
import {
  EVENT_MAX_USES,
  EVENT_PERCENT,
  liveEvent,
} from '../../contracts/events';

// [small line, big line] of each event's title
const TITLE = {
  christmas: ['Christmas', 'Holiday Sale'],
  newyear: ['New Year', 'Fresh Start Sale'],
  valentine: ['Valentine’s', 'Duo Date Deal'],
  easter: ['Easter', 'Long Weekend Sale'],
  halloween: ['Halloween', 'Spooky Sale'],
  blackfriday: ['Black Friday', 'Biggest Sale'],
};

export default function EventPromo() {
  const live = React.useMemo(() => liveEvent(), []);
  const [copied, setCopied] = React.useState(false);
  if (!live) return null;
  const { event } = live;
  const [small, big] = TITLE[event.id];
  const copy = async (e) => {
    // at Christmas the button bursts into snowflakes
    xmasBurst(e && e.currentTarget);
    try {
      await navigator.clipboard.writeText(event.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (err) {}
  };
  return (
    <aside
      className={'ep ep-' + event.id}
      aria-label={
        event.name + ' sale: ' + EVENT_PERCENT + '% off with code ' + event.code
      }
    >
      <div className="ep-art" aria-hidden="true">
        <span className="ep-small">{small}</span>
        <span className="ep-big">{big}</span>
        <span className="ep-spark ep-spark-a">✦</span>
        <span className="ep-spark ep-spark-b">✦</span>
        <span className="ep-spark ep-spark-c">✦</span>
      </div>
      <ul className="ep-points">
        <li>
          <span className="ep-check" aria-hidden="true">
            ✓
          </span>
          <span>
            Save <b className="ep-hot">{EVENT_PERCENT}%</b> on your next{' '}
            {EVENT_MAX_USES} orders
          </span>
        </li>
        <li>
          <span className="ep-check" aria-hidden="true">
            ✓
          </span>
          <span>
            Use code{' '}
            <button
              type="button"
              className="ep-code"
              onClick={copy}
              aria-label={'Copy code ' + event.code}
            >
              {event.code}
              <span className="ep-copy">{copied ? 'Copied!' : 'Copy'}</span>
            </button>{' '}
            at checkout
          </span>
        </li>
      </ul>
    </aside>
  );
}
