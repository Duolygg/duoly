// The Winter Boss (owner decision 2026-12-03): during Christmas every paid order is one hit on
// Frostbyte, a boss the whole community fights together. Shown on the homepage under the
// Christmas sale strip (EventPromo.jsx), only while the Christmas event is on and the figures
// came back (public.winter_boss(), migration 20261203110000, through src/server/home/live.ts).
// Built to sit with that strip: the same slanted edge between the art and the text. Bragging
// rights only: nothing is paid out and nobody is named.
import React from 'react';
import { eventEndLabel, liveEvent } from '../../contracts/events';

const GOLD = '#FFD36E',
  RED = '#FF5A6A',
  ICE = '#8CCBF4',
  GREEN = '#5EEAA8',
  MUTED = '#A79DC4';
const DISPLAY = "'Bricolage Grotesque', 'Bricolage Fallback', sans-serif";
const DAY_MS = 24 * 60 * 60 * 1000;

// Scoped styles for the card. The kicker's pulsing dot uses the keyframes `dlpulse`, which are
// not defined here but in src/design-reference/globals.css: keep that name in sync if it moves.
// Under reduced motion every animation here stops (the falling flakes and the floating -1 hide).
const CSS = `
.wb{position:relative;display:flex;align-items:stretch;margin-top:20px;min-height:236px;border-radius:20px;overflow:hidden;background:#120b22;border:1px solid rgba(140,203,244,.18);box-shadow:0 22px 50px -26px rgba(120,190,255,.55)}
.wb-art{position:relative;flex:0 0 40%;display:flex;align-items:flex-end;justify-content:center;padding:18px 56px 22px 18px;overflow:hidden;clip-path:polygon(0 0,100% 0,calc(100% - 40px) 100%,0 100%);background:radial-gradient(70% 60% at 45% 88%,rgba(140,203,244,.45),transparent 70%),radial-gradient(120% 120% at 0% 0%,#1d3f7a 0%,#10224a 45%,#160d2c 100%)}
.wb-art::after{content:'';position:absolute;top:0;bottom:0;right:18px;width:6px;background:${ICE};transform:skewX(-19.5deg);box-shadow:0 0 16px rgba(140,203,244,.7)}
.wb-aura{position:absolute;left:calc(50% - 20px);bottom:34px;width:220px;height:220px;margin-left:-110px;border-radius:50%;background:radial-gradient(circle,rgba(170,225,255,.35),transparent 65%);animation:wbAura 3.2s ease-in-out infinite}
.wb-ledge{position:absolute;left:calc(50% - 20px);bottom:18px;width:210px;height:30px;margin-left:-105px;border-radius:50%;background:radial-gradient(60% 70% at 50% 35%,#eaf7ff,#9fd2f5 55%,#4c8fd6);box-shadow:0 10px 24px rgba(0,0,0,.45),inset 0 -6px 10px rgba(40,90,160,.5)}
.wb-flake{position:absolute;top:-12px;color:rgba(235,247,255,.85);font-size:12px;line-height:1;animation:wbFall linear infinite;pointer-events:none}
.wb-boss{position:relative;z-index:1;width:178px;height:178px;margin-right:40px;animation:wbIdle 3.2s ease-in-out infinite}
.wb-boss.is-hit{animation:wbHit .5s ease-out}
.wb-boss.is-down{animation:none;transform:rotate(-10deg) translateY(10px);filter:grayscale(.8) brightness(.75)}
.wb-dmg{position:absolute;top:14%;left:62%;font:800 28px/1 ${DISPLAY};color:${RED};text-shadow:0 2px 12px rgba(255,90,106,.7);animation:wbDmg 1.1s ease-out forwards;pointer-events:none}
.wb-stamp{position:absolute;z-index:2;left:calc(50% - 20px);top:42%;transform:translate(-50%,-50%) rotate(-10deg);padding:6px 16px;border:3px solid ${GOLD};border-radius:10px;color:${GOLD};font:800 20px/1.1 ${DISPLAY};letter-spacing:.16em;background:rgba(18,11,34,.78);box-shadow:0 0 24px rgba(255,211,110,.35)}
.wb-body{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center;padding:22px 26px 22px 8px}
.wb-kicker{display:inline-flex;align-self:flex-start;align-items:center;gap:7px;padding:4px 10px;border-radius:999px;background:rgba(255,90,106,.14);color:#FF8593;font-size:11.5px;font-weight:800;letter-spacing:.12em;text-transform:uppercase}
.wb-kicker i{width:7px;height:7px;border-radius:50%;background:currentColor;animation:dlpulse 1.2s ease-in-out infinite}
.wb.is-down .wb-kicker{background:rgba(94,234,168,.14);color:${GREEN}}
.wb.is-down .wb-kicker i{animation:none}
.wb-title{margin:10px 0 0;font:800 30px/1.05 ${DISPLAY};letter-spacing:-.025em;color:#fff}
.wb.is-down .wb-title{color:${GREEN}}
.wb-text{margin:8px 0 0;max-width:520px;font-size:15px;line-height:1.45;color:${MUTED}}
.wb-plate{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-top:18px}
.wb-name{font:800 12px/1 ${DISPLAY};letter-spacing:.2em;color:${GOLD}}
.wb-hp{font:800 18px/1 ${DISPLAY};color:#fff}
.wb-hp small{font-size:13px;font-weight:700;color:${MUTED}}
.wb-bar{position:relative;margin-top:8px;height:22px;padding:3px;border-radius:999px;background:#0a0616;box-shadow:inset 0 0 0 1px rgba(140,203,244,.25),0 0 0 1px rgba(0,0,0,.4)}
.wb-track{position:relative;height:100%;border-radius:999px;overflow:hidden;background:rgba(196,170,255,.08)}
.wb-trail{position:absolute;inset:0 auto 0 0;background:rgba(255,236,200,.85);transition:width 1s cubic-bezier(.3,.7,.2,1) .55s}
.wb-fill{position:absolute;inset:0 auto 0 0;background:linear-gradient(180deg,rgba(255,255,255,.28),transparent 55%),linear-gradient(90deg,#E8364C,${RED} 45%,#FF9A5C 80%,${GOLD});box-shadow:0 0 18px rgba(255,90,106,.55);transition:width .35s ease-out}
.wb-fill::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(255,255,255,.5),transparent);background-size:35% 100%;background-repeat:no-repeat;animation:wbShine 2.8s ease-in-out infinite}
.wb-ticks{position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 calc(10% - 2px),rgba(10,6,22,.6) calc(10% - 2px) 10%)}
.wb-flash{position:absolute;inset:0;background:#fff;opacity:0;animation:wbFlash .45s ease-out}
.wb-foot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-top:16px}
.wb-chips{display:flex;flex-wrap:wrap;gap:8px}
.wb-chip{display:inline-flex;align-items:center;gap:7px;padding:7px 12px;border-radius:999px;background:rgba(140,203,244,.08);border:1px solid rgba(140,203,244,.16);font-size:13px;color:${MUTED};white-space:nowrap}
.wb-chip b{color:#fff;font-weight:800}
.wb-chip svg{color:${ICE}}
.wb-cta{display:inline-flex;align-items:center;gap:8px;padding:11px 20px;border-radius:999px;background:${GOLD};color:#2A1A00;font:800 15px/1 ${DISPLAY};text-decoration:none;box-shadow:0 10px 26px -10px rgba(255,211,110,.8);transition:transform .15s ease,box-shadow .15s ease}
.wb-cta:hover{transform:translateY(-2px);box-shadow:0 14px 30px -10px rgba(255,211,110,.95)}
.wb-cta:focus-visible{outline:2px solid #fff;outline-offset:3px}
.wb.is-down{border-color:rgba(94,234,168,.3);box-shadow:0 22px 50px -26px rgba(94,234,168,.55)}
@keyframes wbIdle{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
@keyframes wbAura{0%,100%{opacity:.65;transform:scale(1)}50%{opacity:1;transform:scale(1.08)}}
@keyframes wbFall{0%{transform:translateY(0) rotate(0)}100%{transform:translateY(270px) rotate(200deg)}}
@keyframes wbHit{0%{transform:translateX(0)}20%{transform:translateX(-9px) rotate(-5deg)}40%{transform:translateX(8px) rotate(4deg)}60%{transform:translateX(-5px)}80%{transform:translateX(3px)}100%{transform:none}}
@keyframes wbDmg{0%{transform:translateY(0) scale(.8);opacity:0}15%{opacity:1;transform:translateY(-6px) scale(1.2)}100%{transform:translateY(-44px) scale(1);opacity:0}}
@keyframes wbShine{0%{background-position:-60% 0}60%,100%{background-position:160% 0}}
@keyframes wbFlash{0%{opacity:.75}100%{opacity:0}}
@media (prefers-reduced-motion:reduce){.wb-aura,.wb-boss,.wb-boss.is-hit,.wb-kicker i,.wb-fill::after,.wb-flash{animation:none}.wb-flake,.wb-dmg{display:none}.wb-trail,.wb-fill,.wb-cta{transition:none}.wb-cta:hover{transform:none}}
@media (max-width:760px){.wb{flex-direction:column}.wb-art{flex-basis:auto;min-height:210px;padding:14px;clip-path:none}.wb-art::after{display:none}.wb-aura,.wb-ledge,.wb-stamp{left:50%}.wb-boss{width:150px;height:150px;margin-right:0}.wb-body{padding:18px 18px 20px}.wb-title{font-size:25px}.wb-cta{width:100%;justify-content:center}}
`;

// a few snowflakes drifting through the art: [left %, seconds to fall, delay]
const FLAKES = [
  [8, 7, 0],
  [22, 9, 2.5],
  [37, 6.5, 1],
  [51, 8.5, 4],
  [66, 7.5, 0.5],
  [80, 10, 3],
  [14, 11, 5.5],
  [44, 9.5, 6.5],
];
const chipIcon = (d) => (
  <svg
    aria-hidden="true"
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={d} />
  </svg>
);
const SWORD = 'M14.5 17.5 3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2';
const SNOW = 'M12 2v20M4.9 7l14.2 10M4.9 17 19.1 7M9 4l3 2 3-2M9 20l3-2 3 2';
const FLAG = 'M4 22V4M4 4h13l-2 4 2 4H4';

/** Frostbyte: an original ice creature with an icicle crown. Knocked out once defeated. */
function Frostbyte({ down }) {
  const eye = (x) =>
    down ? (
      <g
        stroke="#3B4A66"
        strokeWidth="3.2"
        strokeLinecap="round"
        transform={'translate(' + x + ' 60)'}
      >
        <path d="M-5 -5 5 5M5 -5-5 5" />
      </g>
    ) : (
      <g transform={'translate(' + x + ' 60)'}>
        <ellipse rx="6.5" ry="5.5" fill="#2A0D1A" />
        <ellipse rx="3.6" ry="3.2" fill={RED} />
        <circle cx="1.4" cy="-1.4" r="1.1" fill="#fff" />
      </g>
    );
  return (
    <svg viewBox="0 0 120 120" width="100%" height="100%" aria-hidden="true">
      <defs>
        <linearGradient id="wbIce" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E4F6FF" />
          <stop offset=".55" stopColor="#8CCBF4" />
          <stop offset="1" stopColor="#4C8FD6" />
        </linearGradient>
        <linearGradient id="wbBelly" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity=".9" />
          <stop offset="1" stopColor="#CFEBFF" stopOpacity=".6" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="110" rx="36" ry="6" fill="rgba(0,0,0,.35)" />
      {/* arms */}
      <path d="M22 70c-9 2-14 10-12 17 6-1 11-5 14-10Z" fill="#7DBDF0" />
      <path d="M98 70c9 2 14 10 12 17-6-1-11-5-14-10Z" fill="#7DBDF0" />
      {/* body */}
      <path
        d="M60 26c22 0 38 16 38 40v14c0 15-12 26-27 26H49c-15 0-27-11-27-26V66c0-24 16-40 38-40Z"
        fill="url(#wbIce)"
        stroke="#BFE6FF"
        strokeWidth="1.5"
      />
      <path
        d="M60 72c12 0 21 7 21 17s-9 15-21 15-21-5-21-15 9-17 21-17Z"
        fill="url(#wbBelly)"
      />
      {/* snowflake on the belly */}
      <g
        stroke="#6FAEE6"
        strokeWidth="1.8"
        strokeLinecap="round"
        transform="translate(60 89)"
      >
        <path d="M0-8v16M-7-4l14 8M-7 4l14-8" />
      </g>
      {/* icicle crown */}
      <path
        d="M34 36 38 14l7 16 6-22 6 21 6-21 6 22 7-16 4 22c-8-6-17-9-26-9s-18 3-26 9Z"
        fill="#F2FBFF"
        stroke="#BFE6FF"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="60" cy="27" r="3.2" fill={down ? '#8E9AB5' : RED} />
      {/* brows */}
      {down ? null : (
        <g stroke="#2A4C80" strokeWidth="3.4" strokeLinecap="round">
          <path d="M38 50l13 5" />
          <path d="M82 50l-13 5" />
        </g>
      )}
      {eye(46)}
      {eye(74)}
      {/* mouth: a jagged frown, or a wobbly knocked-out one */}
      {down ? (
        <path
          d="M48 76c4-3 8 3 12 0s8 3 12 0"
          fill="none"
          stroke="#3B4A66"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M47 78c4-6 22-6 26 0l-4 2-3-3-3 3-3-3-3 3-3-3-3 3Z"
          fill="#2A0D1A"
          stroke="#2A0D1A"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

const shortDate = (iso) =>
  new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'Europe/Vienna',
  });

export default function WinterBoss({ boss }) {
  const hp = boss.hp;
  const hits = Math.min(boss.hits, hp);
  const left = hp - hits;
  const down = !!boss.defeatedAt || left <= 0;
  // The clock is only read after mount, so the server's HTML and the first render in the browser
  // are the same; the days-left chip keeps its place until then.
  const [now, setNow] = React.useState(null);
  React.useEffect(() => setNow(Date.now()), []);
  const live = now === null ? null : liveEvent(now);
  const daysLeft = live
    ? Math.max(0, Math.ceil((live.endsAt - now) / DAY_MS))
    : null;
  // the day he fell; a defeat without a recorded time counts as today, once the clock is known
  const fell = boss.defeatedAt || (now === null ? null : new Date(now));
  const fellOn = fell ? shortDate(fell) : null;
  // The bar drains from full the first time it shows, then on every new hit: the red drops at
  // once and a pale damage trail follows it down, like a fighting game. A new hit also shakes
  // Frostbyte and floats a -1 over him.
  const [shown, setShown] = React.useState(hp);
  const [hit, setHit] = React.useState(0);
  const last = React.useRef(null);
  React.useEffect(() => {
    if (last.current !== null && hits > last.current) setHit((n) => n + 1);
    last.current = hits;
    const t = setTimeout(() => setShown(left), 150);
    return () => clearTimeout(t);
  }, [hits, left]);
  const pct = (shown / hp) * 100 + '%';
  return (
    <aside
      className={'wb' + (down ? ' is-down' : '')}
      aria-label={
        down
          ? 'Winter Boss Frostbyte was defeated by the Duoly community'
          : 'Winter Boss Frostbyte: ' +
            left +
            ' of ' +
            hp +
            ' health left. Every order this Christmas is a hit.'
      }
    >
      <style>{CSS}</style>
      <div className="wb-art" aria-hidden="true">
        {FLAKES.map(([x, dur, delay]) => (
          <span
            key={x}
            className="wb-flake"
            style={{
              left: x + '%',
              animationDuration: dur + 's',
              animationDelay: delay + 's',
            }}
          >
            ❄
          </span>
        ))}
        <span className="wb-aura" />
        <span className="wb-ledge" />
        <div
          key={hit}
          className={'wb-boss' + (down ? ' is-down' : hit ? ' is-hit' : '')}
        >
          <Frostbyte down={down} />
          {hit && !down ? <span className="wb-dmg">-1</span> : null}
        </div>
        {down ? <span className="wb-stamp">DEFEATED</span> : null}
      </div>
      <div className="wb-body">
        <span className="wb-kicker">
          <i aria-hidden="true" />
          {down ? 'Winter Boss defeated' : 'Winter Boss live'}
        </span>
        <h3 className="wb-title">
          {down ? 'Frostbyte is down!' : 'Take down Frostbyte'}
        </h3>
        <p className="wb-text">
          {down
            ? 'The Duoly community beat him' +
              (fellOn ? ' on ' + fellOn : '') +
              '. Every order this Christmas landed a hit. GG, everyone.'
            : 'Every order this Christmas is a hit. Book a session and help the whole community bring him down before ' +
              eventEndLabel('christmas') +
              '.'}
        </p>
        <div className="wb-plate">
          <span className="wb-name">FROSTBYTE</span>
          <span className="wb-hp">
            {left} <small>/ {hp} HP</small>
          </span>
        </div>
        <div
          className="wb-bar"
          role="meter"
          aria-label="Frostbyte’s health"
          aria-valuemin={0}
          aria-valuemax={hp}
          aria-valuenow={left}
        >
          <div className="wb-track">
            <div className="wb-trail" style={{ width: pct }} />
            <div className="wb-fill" style={{ width: pct }} />
            <div className="wb-ticks" />
            {hit && !down ? <div key={hit} className="wb-flash" /> : null}
          </div>
        </div>
        <div className="wb-foot">
          <div className="wb-chips">
            <span className="wb-chip">
              {chipIcon(SWORD)}
              <span>
                <b>{hits}</b> {hits === 1 ? 'hit' : 'hits'} landed
              </span>
            </span>
            {down ? (
              <span className="wb-chip">
                {chipIcon(FLAG)}
                <span>
                  Defeated{fellOn ? ' ' : ''}
                  {fellOn ? <b>{fellOn}</b> : null}
                </span>
              </span>
            ) : (
              <span
                className="wb-chip"
                // hidden (but holding its place) until the clock is read after mount
                style={daysLeft === null ? { visibility: 'hidden' } : undefined}
              >
                {chipIcon(SNOW)}
                <span>
                  <b>{daysLeft ?? 0}</b> {daysLeft === 1 ? 'day' : 'days'} left
                </span>
              </span>
            )}
          </div>
          {down ? null : (
            <a className="wb-cta" href="#games">
              {chipIcon(SWORD)}
              Land a hit
            </a>
          )}
        </div>
      </div>
    </aside>
  );
}
