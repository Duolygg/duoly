// A little burst of snowflakes and sparkles from a button (Christmas, src/contracts/events.ts):
// the "Queue now" and code "Copy" buttons call it on click. The flakes are drawn in a fixed layer
// over the page, fly out and fade in under a second, then remove themselves. Nothing happens
// outside Christmas.
// It plays for everyone (owner decision 2026-12-02) except people who asked their system for
// reduced motion: for them the button just does its job, with no burst.
import React from 'react';
import { liveEvent } from '../../contracts/events';

const REDUCE = '(prefers-reduced-motion: reduce)';

/** True when the visitor asked their system for reduced motion (false on the server). */
export function prefersReducedMotion() {
  return !!globalThis.matchMedia?.(REDUCE).matches;
}

function onReduceChange(cb) {
  const query = globalThis.matchMedia?.(REDUCE);
  if (!query?.addEventListener) return () => {};
  query.addEventListener('change', cb);
  return () => query.removeEventListener('change', cb);
}

/**
 * prefersReducedMotion() for render: false on the server and while hydrating (so the first
 * render matches the server's HTML), then the real setting, kept current if it changes.
 */
export function useReducedMotion() {
  return React.useSyncExternalStore(
    onReduceChange,
    prefersReducedMotion,
    () => false,
  );
}

const SHAPES = ['❄', '❅', '✦', '❄', '✧', '❆'];
const COLORS = [
  '#FFFFFF',
  '#FFFFFF',
  '#FFD36E',
  '#D6BBFF',
  '#FFFFFF',
  '#FF8A95',
];

export function xmasBurst(target) {
  // globalThis: plain JS here, where the lint setup knows no browser globals
  const { document } = globalThis;
  if (!document || !target || !target.getBoundingClientRect) return;
  if (liveEvent()?.event.id !== 'christmas') return;
  if (prefersReducedMotion()) return;
  const r = target.getBoundingClientRect();
  const layer = document.createElement('div');
  layer.setAttribute('aria-hidden', 'true');
  layer.style.cssText =
    'position:fixed;left:0;top:0;width:0;height:0;z-index:60;pointer-events:none';
  document.body.appendChild(layer);
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  const count = 16;
  let left = count;
  for (let i = 0; i < count; i++) {
    const flake = document.createElement('span');
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
    const distance = 50 + Math.random() * 70;
    const size = 11 + Math.random() * 10;
    flake.textContent = SHAPES[i % SHAPES.length];
    flake.style.cssText =
      'position:absolute;line-height:1;font-weight:700;text-shadow:0 0 8px rgba(214,187,255,.9);' +
      'left:' +
      cx +
      'px;top:' +
      cy +
      'px;font-size:' +
      size +
      'px;color:' +
      COLORS[i % COLORS.length];
    layer.appendChild(flake);
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance - 20;
    const spin = (Math.random() - 0.5) * 360;
    flake
      .animate(
        [
          {
            transform: 'translate(-50%,-50%) scale(.3) rotate(0deg)',
            opacity: 1,
          },
          {
            transform:
              'translate(calc(-50% + ' +
              dx * 0.7 +
              'px), calc(-50% + ' +
              dy * 0.7 +
              'px)) scale(1.1) rotate(' +
              spin / 2 +
              'deg)',
            opacity: 1,
            offset: 0.55,
          },
          {
            transform:
              'translate(calc(-50% + ' +
              dx +
              'px), calc(-50% + ' +
              (dy + 30) +
              'px)) scale(.8) rotate(' +
              spin +
              'deg)',
            opacity: 0,
          },
        ],
        {
          duration: 750 + Math.random() * 300,
          easing: 'cubic-bezier(.2,.8,.3,1)',
        },
      )
      .finished.catch(() => {})
      .then(() => {
        if (--left === 0) layer.remove();
      });
  }
}
