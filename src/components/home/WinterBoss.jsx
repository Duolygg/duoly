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
const SLANT = Math.tan((19.5 * Math.PI) / 180);

// Scoped styles for the card. The kicker's pulsing dot uses the keyframes `dlpulse`, which are
// not defined here but in src/design-reference/globals.css: keep that name in sync if it moves.
// Animations always run for everyone (owner decision): no prefers-reduced-motion switch here.
const CSS = `
.wb{position:relative;display:flex;align-items:stretch;margin-top:20px;min-height:236px;border-radius:20px;overflow:hidden;background:#120b22;border:1px solid rgba(140,203,244,.18);box-shadow:0 22px 50px -26px rgba(120,190,255,.55)}
.wb-art{position:relative;flex:0 0 var(--wb-cut,calc(46% + 29px));min-width:0;box-sizing:border-box;display:flex;align-items:flex-end;justify-content:center;padding:18px 56px 22px 18px;overflow:hidden;background:radial-gradient(70% 60% at 45% 88%,rgba(140,203,244,.45),transparent 70%),radial-gradient(120% 120% at 0% 0%,#1d3f7a 0%,#10224a 45%,#160d2c 100%)}
/* The slanted edge has the same 19.5deg slant as the Christmas sale strip above (EventPromo) and
   continues its line: the text panel's dark backing is skewed from its top left corner, and the
   component measures the strip to place that corner (--wb-cut). The ice stripe is its left border. */
.wb-body::before{content:'';position:absolute;z-index:-1;top:0;bottom:0;left:0;width:calc(100% + 200px);background:#120b22;border-left:6px solid ${ICE};box-shadow:-2px 0 16px rgba(140,203,244,.6);transform:skewX(-19.5deg);transform-origin:0 0;pointer-events:none}
.wb-aura{position:absolute;left:calc(50% - 20px);bottom:34px;width:220px;height:220px;margin-left:-110px;border-radius:50%;background:radial-gradient(circle,rgba(170,225,255,.35),transparent 65%);animation:wbAura 3.2s ease-in-out infinite}
.wb-ledge{position:absolute;left:calc(50% - 20px);bottom:18px;width:210px;height:30px;margin-left:-105px;border-radius:50%;background:radial-gradient(60% 70% at 50% 35%,#eaf7ff,#9fd2f5 55%,#4c8fd6);box-shadow:0 10px 24px rgba(0,0,0,.45),inset 0 -6px 10px rgba(40,90,160,.5)}
.wb-flake{position:absolute;top:-12px;color:rgba(235,247,255,.85);font-size:12px;line-height:1;animation:wbFall linear infinite;pointer-events:none}
.wb-boss{position:relative;z-index:1;width:178px;height:178px;animation:wbIdle 3.2s ease-in-out infinite,wbShake 8.8s linear infinite}
.wb-boss.is-hit{animation:wbHit .5s ease-out}
.wb-fb{overflow:visible;transform-origin:50% 92%;animation:wbBreath 3.2s ease-in-out infinite}
.wb-fb .wb-arm-l,.wb-fb .wb-eyes,.wb-fb .wb-crown,.wb-fb .wb-mouth,.wb-fb .wb-belly-flake{transform-box:fill-box}
.wb-fb .wb-arm-l{transform-origin:85% 15%;animation:wbArmL 1.6s ease-in-out infinite}
.wb-fb .wb-arm-r{transform-box:view-box;transform-origin:94px 68px;animation:wbStaff 8.8s ease-in-out infinite}
.wb-fb .wb-orb-glow{transform-box:fill-box;transform-origin:50% 50%;animation:wbOrb 8.8s ease-in-out infinite}
.wb-fb .wb-charge,.wb-fb .wb-spiral{transform-box:fill-box;transform-origin:50% 50%;opacity:0;animation:wbCharge 8.8s ease-in infinite}
.wb-fb .wb-charge-2{animation-delay:.25s}
.wb-fb .wb-spiral{animation-name:wbSpiral}
.wb-fb .wb-eye-glow{opacity:0;animation:wbEyeGlow 8.8s ease-in-out infinite}
.wb-fb .wb-orbit{transform-box:view-box;transform-origin:60px 72px;animation:wbOrbit 6s linear infinite}
.wb-fb .wb-bolt{opacity:0;animation:wbBolt 8.8s linear infinite}
.wb-fb .wb-nova{opacity:0;animation:wbNova 8.8s ease-out infinite}
.wb-fb .wb-nova-ring{transform-box:fill-box;transform-origin:50% 50%;animation:wbNovaRing 8.8s ease-out infinite}
.wb-fb .wb-nova-shard{animation:wbNovaShard 8.8s ease-out infinite}
.wb-fb .wb-shock{transform-box:fill-box;transform-origin:50% 50%;opacity:0;animation:wbShock 8.8s ease-out infinite}
.wb-fb .wb-spike{transform-box:fill-box;transform-origin:50% 100%;opacity:0;animation:wbSpike 8.8s cubic-bezier(.2,1.4,.4,1) infinite;animation-delay:var(--d)}
.wb-fb .wb-frag{opacity:0;animation:wbFrag 8.8s ease-out infinite;animation-delay:var(--d)}
.wb-scene{position:absolute;inset:0;z-index:0;width:100%;height:100%;pointer-events:none}
.wb-scene .wb-aurora{transform-box:fill-box;transform-origin:50% 50%;animation:wbAurora 7s ease-in-out infinite alternate}
.wb-scene .wb-twinkle circle{animation:wbTwinkle 2.4s ease-in-out infinite}
.wb-scene .wb-twinkle circle:nth-child(2n){animation-delay:.8s}
.wb-scene .wb-twinkle circle:nth-child(3n){animation-delay:1.6s}
.wb-ledge,.wb-scene{animation:wbShake 8.8s linear infinite}
.wb-aura{animation:wbAura 3.2s ease-in-out infinite,wbShake 8.8s linear infinite}
.wb-frost{position:absolute;inset:0;z-index:2;pointer-events:none;opacity:0;background:radial-gradient(60% 70% at 65% 70%,rgba(200,245,255,.55),transparent 70%);box-shadow:inset 0 0 50px 6px rgba(190,240,255,.85);animation:wbFrost 8.8s ease-out infinite}
.wb-body::after{content:'';position:absolute;z-index:2;top:0;bottom:0;left:-10px;width:22px;background:radial-gradient(closest-side,rgba(220,250,255,.95),transparent);transform:skewX(-19.5deg);transform-origin:0 0;opacity:0;pointer-events:none;animation:wbEdge 8.8s ease-out infinite}
.wb.is-down .wb-body::after,.wb.is-down .wb-ledge,.wb.is-down .wb-scene{animation:none}
.wb.is-down .wb-frost{display:none}
.wb-fb .wb-eyes{transform-origin:50% 55%;animation:wbBlink 4.6s ease-in-out infinite}
.wb-fb .wb-crown{transform-origin:50% 100%;animation:wbCrown 3.2s ease-in-out infinite}
.wb-fb .wb-glow{animation:wbGlow 2.4s ease-in-out infinite}
.wb-fb .wb-mouth{transform-origin:50% 20%;animation:wbGrowl 5.3s ease-in-out infinite}
.wb-fb .wb-belly-flake{transform-origin:50% 50%;animation:wbSpin 14s linear infinite}
.wb-boss.is-hit .wb-fb .wb-eyes{animation:wbSquint .5s ease-out}
.wb-boss.is-hit .wb-fb .wb-arm-l{animation-duration:.25s}
.wb-boss.is-down .wb-fb,.wb-boss.is-down .wb-fb *{animation:none}
.wb-boss.is-down{animation:none;transform:rotate(-10deg) translateY(10px);filter:grayscale(.8) brightness(.75)}
.wb-dmg{position:absolute;top:14%;left:62%;font:800 28px/1 ${DISPLAY};color:${RED};text-shadow:0 2px 12px rgba(255,90,106,.7);animation:wbDmg 1.1s ease-out forwards;pointer-events:none}
.wb-stamp{position:absolute;z-index:2;left:calc(50% - 20px);top:42%;transform:translate(-50%,-50%) rotate(-10deg);padding:6px 16px;border:3px solid ${GOLD};border-radius:10px;color:${GOLD};font:800 20px/1.1 ${DISPLAY};letter-spacing:.16em;background:rgba(18,11,34,.78);box-shadow:0 0 24px rgba(255,211,110,.35)}
.wb-body{position:relative;z-index:1;flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center;padding:22px 26px 22px 8px}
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
@keyframes wbBreath{0%,100%{transform:scale(1,1)}50%{transform:scale(1.035,.965)}}
@keyframes wbArmL{0%,100%{transform:rotate(0)}50%{transform:rotate(-16deg)}}
@keyframes wbStaff{0%,4%{transform:rotate(0)}13%,16%{transform:rotate(-14deg)}18.5%{transform:rotate(20deg)}23%{transform:rotate(16deg)}31%,54%{transform:rotate(0)}63%,66%{transform:rotate(-26deg)}68%{transform:rotate(10deg)}74%{transform:rotate(6deg)}84%,100%{transform:rotate(0)}}
@keyframes wbOrb{0%,4%{transform:scale(1);opacity:.55}15%{transform:scale(1.7);opacity:1}18%{transform:scale(2.4);opacity:1}22%{transform:scale(1);opacity:.6}54%{transform:scale(1);opacity:.55}65%{transform:scale(1.9);opacity:1}68%{transform:scale(2.8);opacity:1}73%,100%{transform:scale(1);opacity:.55}}
@keyframes wbCharge{0%,4%{opacity:0;transform:scale(2)}8%{opacity:.9}15%{opacity:.9;transform:scale(.2)}15.5%,54%{opacity:0;transform:scale(2)}58%{opacity:.9}65%{opacity:.9;transform:scale(.2)}65.5%,100%{opacity:0;transform:scale(.2)}}
@keyframes wbSpiral{0%,4%{opacity:0;transform:rotate(0) scale(1.6)}8%{opacity:1}15%{opacity:1;transform:rotate(300deg) scale(.15)}15.5%,54%{opacity:0;transform:rotate(0) scale(1.6)}58%{opacity:1}65%{opacity:1;transform:rotate(300deg) scale(.15)}65.5%,100%{opacity:0;transform:rotate(300deg) scale(.15)}}
@keyframes wbEyeGlow{0%,6%{opacity:0}14%,19%{opacity:1}25%,56%{opacity:0}64%,70%{opacity:1}78%,100%{opacity:0}}
@keyframes wbOrbit{to{transform:rotate(360deg)}}
@keyframes wbBolt{0%,17.5%{opacity:0;transform:translate(114px,28px) scale(.5)}18.5%{opacity:1;transform:translate(120px,30px) scale(1.3)}25%{opacity:1;transform:translate(186px,45px) scale(1.5)}25.5%,100%{opacity:0;transform:translate(190px,46px) scale(1.5)}}
@keyframes wbNova{0%,24.5%{opacity:0;transform:translate(190px,46px) scale(.3)}26%{opacity:1;transform:translate(190px,46px) scale(1)}35%,100%{opacity:0;transform:translate(190px,46px) scale(1.5)}}
@keyframes wbNovaRing{0%,25%{transform:scale(.4)}35%,100%{transform:scale(2.2)}}
@keyframes wbNovaShard{0%,25%{transform:translateX(0)}35%,100%{transform:translateX(12px)}}
@keyframes wbShock{0%,67.5%{opacity:0;transform:scale(.2,.2)}68.5%{opacity:1;transform:scale(1,1)}80%,100%{opacity:0;transform:scale(10,3)}}
@keyframes wbSpike{0%,68%{opacity:0;transform:scaleY(0)}70%{opacity:1;transform:scaleY(1.25)}72.5%{transform:scaleY(1)}84%{opacity:1;transform:scaleY(1) translateY(0)}90%,100%{opacity:0;transform:scaleY(.5) translateY(6px)}}
@keyframes wbFrag{0%,84%{opacity:0;transform:translate(0,0) rotate(0)}85%{opacity:1}94%,100%{opacity:0;transform:translate(var(--fx),var(--fy)) rotate(160deg)}}
@keyframes wbShake{0%,24.8%{translate:0 0}25.5%{translate:3px 0}26.2%{translate:-3px 1px}27%{translate:2px -1px}27.8%,67.8%{translate:0 0}68.5%{translate:-6px 2px}69.2%{translate:6px -2px}70%{translate:-5px 1px}70.8%{translate:4px 0}71.6%{translate:-2px 0}72.4%,100%{translate:0 0}}
@keyframes wbFrost{0%,24.8%{opacity:0}26%{opacity:.45}32%,67.8%{opacity:0}69.2%{opacity:.9}82%,100%{opacity:0}}
@keyframes wbEdge{0%,24.5%{opacity:0}26.5%{opacity:1}37%,100%{opacity:0}}
@keyframes wbAurora{from{transform:translateX(-14px) skewX(-6deg)}to{transform:translateX(14px) skewX(6deg)}}
@keyframes wbTwinkle{0%,100%{opacity:.25}50%{opacity:1}}
@keyframes wbBlink{0%,90%,100%{transform:scaleY(1)}94%{transform:scaleY(.08)}}
@keyframes wbSquint{0%,100%{transform:scaleY(1)}30%,60%{transform:scaleY(.25)}}
@keyframes wbCrown{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}
@keyframes wbGlow{0%,100%{opacity:.1}50%{opacity:.45}}
@keyframes wbGrowl{0%,78%,100%{transform:scaleY(1)}84%,90%{transform:scaleY(1.45)}}
@keyframes wbSpin{to{transform:rotate(360deg)}}
@keyframes wbAura{0%,100%{opacity:.65;transform:scale(1)}50%{opacity:1;transform:scale(1.08)}}
@keyframes wbFall{0%{transform:translateY(0) rotate(0)}100%{transform:translateY(270px) rotate(200deg)}}
@keyframes wbHit{0%{transform:translateX(0)}20%{transform:translateX(-9px) rotate(-5deg)}40%{transform:translateX(8px) rotate(4deg)}60%{transform:translateX(-5px)}80%{transform:translateX(3px)}100%{transform:none}}
@keyframes wbDmg{0%{transform:translateY(0) scale(.8);opacity:0}15%{opacity:1;transform:translateY(-6px) scale(1.2)}100%{transform:translateY(-44px) scale(1);opacity:0}}
@keyframes wbShine{0%{background-position:-60% 0}60%,100%{background-position:160% 0}}
@keyframes wbFlash{0%{opacity:.75}100%{opacity:0}}
@media (max-width:760px){.wb{flex-direction:column}.wb-art{flex-basis:auto;min-height:210px;padding:14px;clip-path:none}.wb-body::after,.wb-body::before{display:none}.wb-aura,.wb-ledge,.wb-stamp{left:50%}.wb-boss{width:150px;height:150px}.wb-body{padding:18px 18px 20px}.wb-title{font-size:25px}.wb-cta{width:100%;justify-content:center}}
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

/** Frostbyte: an original ice creature with a crystal crown and an ice staff. Shaded with
 * gradients, no outlines. Every few seconds he charges the staff and fires an ice bolt that
 * shatters into a frost burst (the wb-* animations above). Knocked out once defeated. */
const BROW = '#1B3A6B';
// one crown crystal: a pale lit face and a deeper shaded face
function Shard({ x, y, w, h, tilt }) {
  const tip = x + tilt + ' ' + (y - h);
  return (
    <g>
      <path
        d={'M' + (x - w) + ' ' + y + 'L' + tip + 'L' + x + ' ' + y + 'Z'}
        fill="#F7FDFF"
      />
      <path
        d={'M' + x + ' ' + y + 'L' + tip + 'L' + (x + w) + ' ' + y + 'Z'}
        fill="#8CC8F2"
      />
    </g>
  );
}
const SHARDS = [
  [44, 42, 4.5, 12, -5],
  [52, 39.5, 5, 18, -2],
  [60, 38.5, 6, 24, 0],
  [68, 39.5, 5, 18, 2],
  [76, 42, 4.5, 12, 5],
];
// the frost burst where the bolt lands: six shards flying out
const NOVA_SHARDS = [0, 60, 120, 180, 240, 300];
// the ice spikes the staff slam raises, left to right: [x, height, half width]
const SPIKES = [
  [114, 16, 4.5],
  [130, 26, 6],
  [148, 36, 7],
  [168, 48, 8.5],
  [192, 62, 10],
];
function Frostbyte({ down }) {
  // angry eyes: the white is cut by a slanted lid; the iris looks in toward the nose
  const eye = (x, side) => {
    const inward = side === 'L' ? 1 : -1;
    if (down)
      return (
        <path
          transform={'translate(' + x + ' 60)'}
          d="M-4.5 -4.5 4.5 4.5M4.5 -4.5-4.5 4.5"
          stroke="#2A3E62"
          strokeWidth="3"
          strokeLinecap="round"
        />
      );
    return (
      <g>
        <ellipse
          cx={x}
          cy="61.5"
          rx="9"
          ry="8.4"
          fill="#3F76C2"
          opacity=".28"
        />
        <g clipPath={'url(#wbLid' + side + ')'}>
          <ellipse cx={x} cy="61" rx="7" ry="6.8" fill="#fff" />
          <circle cx={x + 1.3 * inward} cy="62.2" r="3.9" fill={RED} />
          <circle cx={x + 1.5 * inward} cy="62.6" r="1.8" fill="#2A0A16" />
          <circle cx={x - 1.3 + 1.3 * inward} cy="60.6" r="1.2" fill="#fff" />
        </g>
      </g>
    );
  };
  return (
    <svg
      className="wb-fb"
      viewBox="0 0 120 120"
      width="100%"
      height="100%"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="wbBody" cx=".38" cy=".3" r=".8">
          <stop offset="0" stopColor="#F2FBFF" />
          <stop offset=".42" stopColor="#ABDDFB" />
          <stop offset=".8" stopColor="#5E9FE2" />
          <stop offset="1" stopColor="#3F76C2" />
        </radialGradient>
        <radialGradient id="wbShade" cx=".35" cy=".3" r=".85">
          <stop offset=".6" stopColor="#1E3F86" stopOpacity="0" />
          <stop offset="1" stopColor="#1E3F86" stopOpacity=".55" />
        </radialGradient>
        <linearGradient id="wbLimb" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#A6D8FA" />
          <stop offset="1" stopColor="#4A80C8" />
        </linearGradient>
        <linearGradient id="wbBelly" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#D2ECFF" />
        </linearGradient>
        <linearGradient id="wbBand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F4FBFF" />
          <stop offset="1" stopColor="#A9D7F6" />
        </linearGradient>
        <linearGradient id="wbGem" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={down ? '#C3CCDD' : '#FF8A9A'} />
          <stop offset="1" stopColor={down ? '#7A869E' : '#D81E3C'} />
        </linearGradient>
        <radialGradient id="wbGlowFill">
          <stop offset="0" stopColor={RED} stopOpacity=".75" />
          <stop offset="1" stopColor={RED} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="wbShaft" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#E8F6FF" />
          <stop offset=".5" stopColor="#8FC4EE" />
          <stop offset="1" stopColor="#3F6FB5" />
        </linearGradient>
        <radialGradient id="wbOrb" cx=".4" cy=".35" r=".7">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset=".45" stopColor="#9FF0FF" />
          <stop offset="1" stopColor="#2F8CE0" />
        </radialGradient>
        <radialGradient id="wbOrbGlow">
          <stop offset="0" stopColor="#B8F4FF" stopOpacity=".95" />
          <stop offset=".45" stopColor="#6FD8FF" stopOpacity=".45" />
          <stop offset="1" stopColor="#6FD8FF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="wbBoltTail" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#9FF0FF" stopOpacity="0" />
          <stop offset="1" stopColor="#E6FCFF" stopOpacity=".95" />
        </linearGradient>
        <clipPath id="wbLidL">
          <path d="M38 54.5 56 58.8V72H38Z" />
        </clipPath>
        <clipPath id="wbLidR">
          <path d="M82 54.5 64 58.8V72H82Z" />
        </clipPath>
      </defs>
      <ellipse cx="60" cy="110" rx="30" ry="4.5" fill="#0B1A3A" opacity=".35" />
      {/* feet and the free arm, tucked behind the body */}
      <ellipse cx="47" cy="105" rx="10" ry="5.5" fill="url(#wbLimb)" />
      <ellipse cx="73" cy="105" rx="10" ry="5.5" fill="url(#wbLimb)" />
      <g className="wb-arm-l">
        <path
          d="M28 64C17 64 10 73 12 81c1 6 8 7 12 3 4-4 6-10 6-15Z"
          fill="url(#wbLimb)"
        />
      </g>
      {/* body, with shading, a rim light and a glossy highlight */}
      <path
        d="M60 33c22 0 36 16 36 37 0 21-14 35-36 35S24 91 24 70c0-21 14-37 36-37Z"
        fill="url(#wbBody)"
      />
      <path
        d="M60 33c22 0 36 16 36 37 0 21-14 35-36 35S24 91 24 70c0-21 14-37 36-37Z"
        fill="url(#wbShade)"
      />
      <path
        d="M89 78c-3 12-13 20-26 21"
        fill="none"
        stroke="#D6F0FF"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity=".6"
      />
      <ellipse
        cx="42"
        cy="47"
        rx="7"
        ry="3.6"
        transform="rotate(-32 42 47)"
        fill="#fff"
        opacity=".8"
      />
      <circle cx="50" cy="41.5" r="1.7" fill="#fff" opacity=".85" />
      {/* belly with a six-armed snowflake */}
      <ellipse
        cx="60"
        cy="90"
        rx="19"
        ry="13"
        fill="url(#wbBelly)"
        opacity=".92"
      />
      <g
        transform="translate(60 90)"
        stroke="#78B1E6"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      >
        <g className="wb-belly-flake">
          {[0, 60, 120].map((a) => (
            <path
              key={a}
              transform={'rotate(' + a + ')'}
              d="M0-8V8M-2.4-6.2 0-4 2.4-6.2M-2.4 6.2 0 4 2.4 6.2"
            />
          ))}
        </g>
      </g>
      {/* crystal crown: five shards on a band, a gem in the middle */}
      <g className="wb-crown">
        {SHARDS.map(([x, y, w, h, tilt]) => (
          <Shard key={x} x={x} y={y} w={w} h={h} tilt={tilt} />
        ))}
        <path
          d="M37 44c7-6 39-6 46 0l-1.5 5c-8-5-35-5-43 0Z"
          fill="url(#wbBand)"
        />
        {down ? null : (
          <circle
            className="wb-glow"
            cx="60"
            cy="44.5"
            r="11"
            fill="url(#wbGlowFill)"
          />
        )}
        <path d="M60 39.5 64.5 44.5 60 49.5 55.5 44.5Z" fill="url(#wbGem)" />
        <path d="M60 40.8 62.4 44.2 60 45.2Z" fill="#fff" opacity=".75" />
      </g>
      {/* face */}
      {down ? null : (
        <g stroke={BROW} strokeWidth="3.4" strokeLinecap="round">
          <path d="M40 50.5 53 55" />
          <path d="M80 50.5 67 55" />
        </g>
      )}
      <g className="wb-eyes">
        {eye(48, 'L')}
        {eye(72, 'R')}
      </g>
      {down ? null : (
        <g className="wb-eye-glow">
          <circle cx="49.3" cy="62.2" r="7.5" fill="url(#wbOrbGlow)" />
          <circle cx="70.7" cy="62.2" r="7.5" fill="url(#wbOrbGlow)" />
          <circle cx="49.3" cy="62.2" r="3.9" fill="#5FD8FF" />
          <circle cx="70.7" cy="62.2" r="3.9" fill="#5FD8FF" />
          <circle cx="49.3" cy="62.2" r="1.6" fill="#F4FEFF" />
          <circle cx="70.7" cy="62.2" r="1.6" fill="#F4FEFF" />
        </g>
      )}
      <ellipse cx="39" cy="70" rx="4.5" ry="2.2" fill="#FF8FA8" opacity=".35" />
      <ellipse cx="81" cy="70" rx="4.5" ry="2.2" fill="#FF8FA8" opacity=".35" />
      {/* mouth: a snarl with two icicle fangs, or a wobbly knocked-out line */}
      {down ? (
        <path
          d="M49 76c3.5-3 7.5 3 11 0s7.5 3 11 0"
          fill="none"
          stroke="#2A3E62"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      ) : (
        <g className="wb-mouth">
          <path d="M50 76c3-5 17-5 20 0-4 3-16 3-20 0Z" fill="#2A0E2E" />
          <path
            d="M54.6 73.4 56.4 76.8 58.2 72.6ZM61.8 72.6 63.6 76.8 65.4 73.4Z"
            fill="#fff"
          />
        </g>
      )}
      {/* the staff arm: winds up, then thrusts the staff forward to fire */}
      <g className="wb-arm-r">
        <path
          d="M92 64c11 0 18 9 16 17-1 6-8 7-12 3-4-4-6-10-6-15Z"
          fill="url(#wbLimb)"
        />
        <path
          d="M110.5 107 99.5 30"
          stroke="url(#wbShaft)"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
        <path
          d="M108.6 94l3.4-.5M107.6 87l3.4-.5"
          stroke="#E8F6FF"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity=".7"
        />
        <circle
          className="wb-orb-glow"
          cx="99"
          cy="23"
          r="14"
          fill="url(#wbOrbGlow)"
        />
        <path d="M99 6.5 101.6 15 99 18.5 96.4 15Z" fill="#E6F7FF" />
        <path d="M99 6.5 101.6 15 99 18.5Z" fill="#8CC8F2" />
        <path d="M89.5 13 95.5 18 94.8 21.2 90.6 18.8Z" fill="#CBEBFF" />
        <path d="M108.5 13 102.5 18 103.2 21.2 107.4 18.8Z" fill="#8CC8F2" />
        <path d="M95 29.5h8l-1 3h-6Z" fill="#7FB3E6" />
        <circle
          cx="99"
          cy="23.5"
          r="6"
          fill={down ? '#9AA7BE' : 'url(#wbOrb)'}
        />
        <circle cx="97" cy="21.4" r="1.8" fill="#fff" opacity=".9" />
        <circle cx="105.5" cy="79.5" r="5.6" fill="url(#wbLimb)" />
        <path
          d="M102 77.5c1.5-1.2 3.5-1.4 5-.6"
          stroke="#D6F0FF"
          strokeWidth="1.2"
          strokeLinecap="round"
          fill="none"
          opacity=".7"
        />
      </g>
      {down ? null : (
        <g className="wb-attack">
          {/* frost motes circling him all the time */}
          <g className="wb-orbit" fill="#E6FCFF">
            <path d="M14 60l1.2 2.8 2.8 1.2-2.8 1.2-1.2 2.8-1.2-2.8-2.8-1.2 2.8-1.2Z" />
            <circle cx="104" cy="96" r="1.6" opacity=".8" />
            <circle cx="30" cy="104" r="1.2" opacity=".7" />
            <path d="M96 40l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9Z" />
          </g>
          {/* charge: frost rings and motes pulled into the orb */}
          <circle
            className="wb-charge"
            cx="84"
            cy="25"
            r="18"
            fill="none"
            stroke="#B8F4FF"
            strokeWidth="1.8"
          />
          <circle
            className="wb-charge wb-charge-2"
            cx="84"
            cy="25"
            r="18"
            fill="none"
            stroke="#E6FCFF"
            strokeWidth="1.2"
          />
          <g transform="translate(84 25)">
            <g className="wb-spiral" fill="#DDF8FF">
              {[0, 60, 120, 180, 240, 300].map((a) => (
                <circle
                  key={a}
                  cx={16 * Math.cos((a * Math.PI) / 180)}
                  cy={16 * Math.sin((a * Math.PI) / 180)}
                  r={a % 120 ? 1.3 : 2}
                />
              ))}
            </g>
          </g>
          {/* the bolt: an icicle with a glowing trail, flying right */}
          <g className="wb-bolt">
            <circle cx="-52" cy="3" r="1.6" fill="#E6FCFF" opacity=".5" />
            <circle cx="-38" cy="-4" r="1.3" fill="#E6FCFF" opacity=".7" />
            <circle cx="-24" cy="4" r="1.1" fill="#FFFFFF" opacity=".8" />
            <path d="M-46 -2.5h40v5h-40Z" fill="url(#wbBoltTail)" />
            <path d="M-30 -1h26v2h-26Z" fill="#FFFFFF" opacity=".8" />
            <path d="M10 0-8 -6-4 0-8 6Z" fill="#E6FCFF" />
            <path d="M10 0-8 -6-4 0Z" fill="#9FE6FF" />
            <circle cx="-2" r="7" fill="url(#wbOrbGlow)" />
          </g>
          {/* impact: a frost burst with flying shards */}
          <g className="wb-nova">
            <circle r="16" fill="url(#wbOrbGlow)" />
            <circle r="5" fill="#F4FEFF" />
            <circle
              className="wb-nova-ring"
              r="12"
              fill="none"
              stroke="#DDF8FF"
              strokeWidth="2"
            />
            {NOVA_SHARDS.map((a) => (
              <g key={a} transform={'rotate(' + a + ')'}>
                <path
                  className="wb-nova-shard"
                  d="M8 0 16-3 26 0 16 3Z"
                  fill="#E6FCFF"
                />
              </g>
            ))}
          </g>
          {/* the slam: a shockwave on the ice and a row of ice spikes bursting up */}
          <ellipse
            className="wb-shock"
            cx="108"
            cy="109"
            rx="8"
            ry="2.6"
            fill="none"
            stroke="#DDF8FF"
            strokeWidth="1.6"
          />
          {SPIKES.map(([x, h, w], i) => (
            <g key={x} style={{ '--d': i * 0.11 + 's' }}>
              <ellipse
                className="wb-spike"
                cx={x}
                cy="110"
                rx={w * 1.6}
                ry="2.4"
                fill="url(#wbOrbGlow)"
              />
              <g className="wb-spike">
                <path
                  d={
                    'M' +
                    (x - w * 2.2) +
                    ' 110l' +
                    w * 0.6 +
                    ' ' +
                    -h * 0.45 +
                    'l' +
                    w * 0.9 +
                    ' ' +
                    h * 0.3 +
                    'Z'
                  }
                  fill="#BFE6FF"
                />
                <path
                  d={
                    'M' +
                    (x - w) +
                    ' 110L' +
                    (x - w * 0.6) +
                    ' ' +
                    (110 - h * 0.7) +
                    'L' +
                    x +
                    ' ' +
                    (110 - h) +
                    'V110Z'
                  }
                  fill="#F2FBFF"
                />
                <path
                  d={
                    'M' +
                    x +
                    ' 110V' +
                    (110 - h) +
                    'L' +
                    (x + w * 0.6) +
                    ' ' +
                    (110 - h * 0.75) +
                    'L' +
                    (x + w) +
                    ' 110Z'
                  }
                  fill="#7FBFEE"
                />
              </g>
              {[
                [-9, -18],
                [8, -22],
                [14, -8],
              ].map(([fx, fy], k) => (
                <path
                  key={k}
                  className="wb-frag"
                  style={{ '--fx': fx + 'px', '--fy': fy + 'px' }}
                  d={
                    'M' +
                    (x - 1.5 + k * 1.5) +
                    ' ' +
                    (110 - h * (0.4 + k * 0.2)) +
                    'l2.4-3 1.6 3.4Z'
                  }
                  fill="#E6FCFF"
                />
              ))}
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}

/** The frozen night behind Frostbyte: stars, an aurora, icy mountains and a frozen lake. */
function WinterScene() {
  return (
    <svg
      className="wb-scene"
      viewBox="0 0 480 236"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="wbAuroraFill" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5EEAA8" stopOpacity="0" />
          <stop offset=".35" stopColor="#5EEAA8" stopOpacity=".55" />
          <stop offset=".7" stopColor="#7CC4FF" stopOpacity=".45" />
          <stop offset="1" stopColor="#B48CFF" stopOpacity="0" />
        </linearGradient>
        <filter id="wbSoft" x="-10%" y="-60%" width="120%" height="220%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <linearGradient id="wbFar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3D6AAE" />
          <stop offset="1" stopColor="#1A2F5E" />
        </linearGradient>
        <linearGradient id="wbNear" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#24427E" />
          <stop offset="1" stopColor="#111F45" />
        </linearGradient>
        <linearGradient id="wbLake" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8EC9F2" />
          <stop offset=".25" stopColor="#3C6DB0" />
          <stop offset="1" stopColor="#152A58" />
        </linearGradient>
      </defs>
      <g className="wb-twinkle" fill="#EAF7FF">
        <circle cx="40" cy="30" r="1.2" />
        <circle cx="96" cy="16" r="1" />
        <circle cx="150" cy="42" r="1.4" />
        <circle cx="210" cy="20" r="1" />
        <circle cx="262" cy="50" r="1.2" />
        <circle cx="318" cy="24" r="1.5" />
        <circle cx="372" cy="40" r="1" />
        <circle cx="430" cy="18" r="1.3" />
        <circle cx="70" cy="66" r=".9" />
        <circle cx="400" cy="74" r=".9" />
      </g>
      <g filter="url(#wbSoft)">
        <path
          className="wb-aurora"
          d="M-20 70C60 20 140 90 230 44s160-10 270 20v26C380 60 320 64 232 82S70 110-20 96Z"
          fill="url(#wbAuroraFill)"
        />
        <path
          className="wb-aurora"
          style={{ animationDelay: '-3s' }}
          d="M40 108c80-34 150 8 230-20s140-6 230 8v18c-90-14-140-12-228 6S120 140 40 124Z"
          fill="url(#wbAuroraFill)"
          opacity=".7"
        />
      </g>
      <path
        d="M0 176l34-38 24 20 40-52 30 34 26-22 44 58 34-30 38 40 36-50 42 46 28-24 44 46 26-18 40 34v26H0Z"
        fill="url(#wbFar)"
        opacity=".85"
      />
      <path
        d="M98 106l-9 11 6-2 4 5 5-8Zm56 12-8 10 6-2 3 5 4-7Zm152 18-8 10 6-2 3 5 4-7Zm-74 10-6 8 5-1 2 4 4-6Z"
        fill="#DCEFFF"
        opacity=".55"
      />
      <path
        d="M0 196l46-30 30 18 52-36 40 30 44-24 50 34 38-22 56 30 40-26 48 28 36-16v36H0Z"
        fill="url(#wbNear)"
      />
      <path d="M0 196h480v40H0Z" fill="url(#wbLake)" />
      <path
        d="M30 206h70M150 214h90M300 204h60M380 220h70M60 226h50"
        stroke="#DFF3FF"
        strokeOpacity=".35"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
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
  // Place the slanted edge on the extension of the sale strip's slant above (same angle, same
  // line). Measured, since the strip's width follows its text; without the strip the CSS default
  // stays. Phones stack the card and have no slant.
  const card = React.useRef(null);
  React.useEffect(() => {
    const el = card.current;
    const strip =
      el && el.parentElement && el.parentElement.querySelector('.ep-art');
    if (!el || !strip || typeof ResizeObserver === 'undefined')
      return undefined;
    const place = () => {
      const art = el.querySelector('.wb-art');
      if (!art || globalThis.innerWidth <= 760)
        return el.style.removeProperty('--wb-cut');
      const s = strip.getBoundingClientRect();
      const a = art.getBoundingClientRect();
      // strip edge: top right corner, 40px further left at its bottom; carry on at 19.5deg.
      // The ice stripe (6px) then sits where the strip's coloured stripe does, just inside the cut.
      const x = s.right - 40 - (a.top - s.bottom) * SLANT - 5;
      el.style.setProperty(
        '--wb-cut',
        Math.max(0, Math.round(x - a.left)) + 'px',
      );
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(strip);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <aside
      ref={card}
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
        <WinterScene />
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
        <span className="wb-frost" />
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
