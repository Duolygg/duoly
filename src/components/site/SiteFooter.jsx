import { useEffect, useRef, useState } from 'react';
import { FOOTER_COLUMNS } from '../../site/nav';
import { GAME_OWNERS_TEXT } from '../../design-reference/lib/games';
import BundledImage from '../shared/BundledImage';
import { eventLastDay, liveEvent } from '../../contracts/events';
import './site-footer-xmas.css';

// The one footer for every page (Fabian 2026-10-30): the homepage design with "Made in Vienna",
// the live Vienna clock and the link columns. Home.jsx and SiteLayout.astro both render this, so
// the pages can't drift apart again. bottomSpace leaves room for a sticky bar (the homepage's order
// bar needs 120 px); topSpace is the gap above it on the other pages.

// Vienna time and whether the team is awake (08:00 to midnight). Null before the first tick, so the
// server render and the first client render match.
export function viennaClock(now) {
  if (!now)
    return {
      hm: '--:--',
      s: '--',
      status: 'Checking Vienna time…',
      dot: '#8E84AB',
    };
  const parts = {};
  new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Vienna',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  })
    .formatToParts(new Date(now))
    .forEach((p) => {
      parts[p.type] = p.value;
    });
  const awake = parseInt(parts.hour, 10) % 24 >= 8;
  return {
    hm: (parts.hour === '24' ? '00' : parts.hour) + ':' + parts.minute,
    s: parts.second,
    status: awake
      ? 'Our team is online'
      : 'Team’s asleep, support still live 24/7',
    dot: awake ? '#5EEAA8' : '#F0A6FF',
  };
}

// Christmas: how far Christmas Eve is, in Vienna's calendar. Null before the first tick, outside
// December and after the Christmas event's last day (src/contracts/events.ts), so the server render
// and the first client render match.
export function xmasCountdown(now) {
  if (!now) return null;
  const p = {};
  new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Vienna',
    month: 'numeric',
    day: 'numeric',
  })
    .formatToParts(new Date(now))
    .forEach((x) => {
      p[x.type] = x.value;
    });
  const month = parseInt(p.month, 10);
  const day = parseInt(p.day, 10);
  const [lastMonth, lastDay] = eventLastDay(
    'christmas',
    new Date(now).getUTCFullYear(),
  );
  if (month !== lastMonth || day > lastDay) return null;
  if (day < 23) return 24 - day + ' days to Christmas Eve';
  if (day === 23) return 'Christmas Eve is tomorrow';
  if (day === 24) return 'It’s Christmas Eve';
  return 'Merry Christmas';
}

// where the fairy lights hang: one bulb at the bottom of each dip of the wire
const BULBS = ['r', 'g', 'y', 'b', 'r', 'y', 'g', 'b', 'r', 'g', 'y', 'b'];
// the snowfall: left %, size px, fall s, delay s, drift px
const FLAKES = [
  [4, 3, 9, 0, 10],
  [11, 2, 12, 4, 8],
  [19, 4, 10, 2, 14],
  [27, 2, 13, 7, 6],
  [34, 3, 11, 1, 12],
  [42, 2, 9, 5, 9],
  [51, 3, 12, 3, 11],
  [58, 2, 10, 8, 7],
  [66, 4, 13, 2, 15],
  [73, 2, 9, 6, 8],
  [81, 3, 11, 0, 10],
  [88, 2, 12, 4, 6],
  [95, 3, 10, 7, 12],
];
const WIRE =
  'M0 4' +
  Array.from(
    { length: 12 },
    (_, i) => ' Q' + (i * 100 + 50) + ' 22 ' + (i + 1) * 100 + ' 4',
  ).join('');

// The Christmas version of the Vienna card (styles: site-footer-xmas.css).
function XmasCard({ clock, countdown }) {
  return (
    <div className="fx-card">
      <div className="fx-snow" aria-hidden="true">
        {FLAKES.map(([left, size, fall, delay, drift], i) => (
          <i
            key={i}
            style={{
              left: left + '%',
              width: size + 'px',
              height: size + 'px',
              animationDuration: fall + 's',
              animationDelay: -delay + 's',
              '--fx-drift': drift + 'px',
            }}
          />
        ))}
      </div>
      <div className="fx-lights" aria-hidden="true">
        <svg viewBox="0 0 1200 24" preserveAspectRatio="none">
          <path d={WIRE} />
        </svg>
        {BULBS.map((c, i) => (
          <span
            key={i}
            className={'fx-bulb fx-' + c}
            style={{
              left: ((i * 100 + 50) / 12).toFixed(3) + '%',
              animationDelay: (i % 4) * 0.45 + 's',
            }}
          />
        ))}
      </div>
      <svg
        className="fx-drift"
        aria-hidden="true"
        viewBox="0 0 1200 40"
        preserveAspectRatio="none"
      >
        <path d="M0 40V26C90 14 170 30 260 22S430 8 520 20 690 34 790 22 960 10 1060 20 1160 28 1200 22V40Z" />
      </svg>
      <div className="fx-main">
        <div className="fx-flag">
          <img
            src="/assets/flags/at.png"
            alt="Austrian flag"
            width="64"
            height="64"
          />
          <img
            className="fx-hat"
            src="/assets/brand/santa-hat.svg"
            alt=""
            aria-hidden="true"
          />
        </div>
        <div className="fx-copy">
          <div className="fx-kicker">
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24">
              <path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 3.5l3 2.5 3-2.5M9 20.5l3-2.5 3 2.5M2.6 10.6l3.7.9-1.3 3.6M21.4 13.4l-3.7-.9 1.3-3.6M5 8.9 6.3 12.5 2.6 13.4M19 15.1l-1.3-3.6 3.7-.9" />
            </svg>
            Merry Christmas from Vienna
          </div>
          <p className="fx-line">
            The Christkindlmarkt queue takes 20 minutes.{' '}
            <span>Your duo takes 2.</span>
          </p>
          <p className="fx-sub">
            Punsch in one hand, controller in the other. We’re here all through
            the holidays.
          </p>
        </div>
      </div>
      <div className="fx-clock">
        <span className="fx-label">Local time · Vienna</span>
        <span className="fx-time">
          {clock.hm}
          <span>:{clock.s}</span>
        </span>
        <span className="fx-status">
          <span style={{ background: clock.dot }} />
          {clock.status}
        </span>
        {countdown ? (
          <span className="fx-count">
            <img
              src="/assets/events/icons/christmas.svg"
              alt=""
              aria-hidden="true"
            />
            {countdown}
          </span>
        ) : null}
      </div>
    </div>
  );
}

export default function SiteFooter({ bottomSpace = 64, topSpace = 0 }) {
  const [now, setNow] = useState(null);
  const root = useRef(null);
  // The clock reads the right time from its first render on, but it only re-renders while the
  // footer is actually on screen. Ticking it once a second from load cost a React render plus a
  // style and paint pass every second of the page's life, for seconds nobody was looking at:
  // on the homepage the footer sits past six screens of content. Scrolling to it resumes the
  // tick in the same frame the observer fires, so it never shows a stale second.
  useEffect(() => {
    let timer = 0;
    let onScreen = true;
    const tick = () => setNow(Date.now());
    const stop = () => {
      window.clearInterval(timer);
      timer = 0;
    };
    const sync = () => {
      const run = onScreen && document.visibilityState === 'visible';
      if (!run) return stop();
      tick();
      if (!timer) timer = window.setInterval(tick, 1000);
    };
    tick();
    const element = root.current;
    let observer = null;
    if (element && typeof IntersectionObserver !== 'undefined') {
      onScreen = false;
      observer = new IntersectionObserver(([entry]) => {
        onScreen = entry.isIntersecting;
        sync();
      });
      observer.observe(element);
    }
    document.addEventListener('visibilitychange', sync);
    sync();
    return () => {
      if (observer) observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
      stop();
    };
  }, []);
  const clock = viennaClock(now);
  const xmas = liveEvent()?.event.id === 'christmas';
  return (
    <footer
      ref={root}
      className="site-footer"
      style={{
        marginTop: topSpace + 'px',
        borderTop: '1px solid rgba(196, 170, 255, .08)',
      }}
    >
      <div
        style={{
          maxWidth: 'var(--page-max, 1240px)',
          margin: '0 auto',
          padding: '40px 24px 0',
        }}
      >
        {xmas ? (
          <XmasCard clock={clock} countdown={xmasCountdown(now)} />
        ) : (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '28px 40px',
              padding: '28px 32px',
              borderRadius: '26px',
              background: '#120B22',
              border: '1px solid rgba(196, 170, 255, .1)',
            }}
          >
            <div
              style={{
                flex: '1 1 420px',
                minWidth: '0',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
              }}
            >
              <img
                src="/assets/flags/at.png"
                alt="Austrian flag"
                width="64"
                height="64"
                style={{
                  flex: '0 0 auto',
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  display: 'block',
                  boxShadow: '0 10px 30px rgba(200, 16, 46, .35)',
                }}
              />
              <div style={{ minWidth: '0' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '13px',
                    fontWeight: '600',
                    color: '#F0A6FF',
                    letterSpacing: '.02em',
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fill="#F0A6FF"
                      d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.2 0 3.6 1.2 5.3 3.1 1.7-1.9 3.1-3.1 5.3-3.1 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z"
                    />
                  </svg>
                  Made in Vienna, Austria
                </div>
                <p
                  style={{
                    margin: '6px 0 0',
                    fontFamily:
                      "'Bricolage Grotesque', 'Bricolage Fallback', sans-serif",
                    fontSize: '22px',
                    fontWeight: '700',
                    letterSpacing: '-.02em',
                    lineHeight: '1.25',
                    color: '#FFFFFF',
                  }}
                >
                  “Mozart took years to finish a symphony. You’ll be in a match
                  in 2 minutes.”
                </p>
              </div>
            </div>
            <div
              style={{
                flex: '0 0 auto',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
                paddingLeft: '28px',
                borderLeft: '1px solid rgba(196, 170, 255, .12)',
              }}
            >
              <span
                style={{
                  fontSize: '12px',
                  fontWeight: '600',
                  letterSpacing: '.1em',
                  textTransform: 'uppercase',
                  color: '#8E84AB',
                }}
              >
                Local time · Vienna
              </span>
              <span
                style={{
                  fontFamily:
                    "'Bricolage Grotesque', 'Bricolage Fallback', sans-serif",
                  fontSize: '44px',
                  fontWeight: '700',
                  letterSpacing: '-.03em',
                  lineHeight: '1',
                  color: '#FFFFFF',
                }}
              >
                {clock.hm}:{clock.s}
              </span>
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '13px',
                  color: '#A79DC4',
                }}
              >
                <span
                  style={{
                    width: '7px',
                    height: '7px',
                    borderRadius: '50%',
                    background: clock.dot,
                  }}
                />
                {clock.status}
              </span>
            </div>
          </div>
        )}
      </div>
      <div
        style={{
          maxWidth: 'var(--page-max, 1240px)',
          margin: '0 auto',
          padding: '40px 24px ' + bottomSpace + 'px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: '28px',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <span
            // Christmas: the logo wears a Santa hat (globals.css .santa-hat)
            className={
              liveEvent()?.event.id === 'christmas' ? 'santa-hat' : undefined
            }
            style={{ display: 'flex', alignSelf: 'flex-start' }}
          >
            <BundledImage
              src="/assets/brand/logo-wordmark.webp"
              alt="Duoly"
              width="144"
              height="54"
              loading="lazy"
              decoding="async"
              style={{ width: '144px', height: '54px' }}
            />
          </span>
          <span
            style={{ fontSize: '13px', color: '#7C7199', maxWidth: '360px' }}
          >
            © 2026 Duoly. Not affiliated with {GAME_OWNERS_TEXT}.
          </span>
        </div>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '40px',
            fontSize: '14px',
          }}
        >
          {FOOTER_COLUMNS.map((col) => (
            <div
              key={col.title}
              style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
            >
              <span style={{ fontWeight: '600', color: '#FFFFFF' }}>
                {col.title}
              </span>
              {col.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  rel={l.href.startsWith('http') ? 'noopener' : undefined}
                  style={{ textDecoration: 'none' }}
                >
                  {l.label}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
