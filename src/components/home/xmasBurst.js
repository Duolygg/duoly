// A little burst of snowflakes and sparkles from a button (Christmas, src/contracts/events.ts):
// the "Queue now" and code "Copy" buttons call it on click. xmasHover (below) adds a few ice
// crystals that drift off buttons and cards as the mouse moves onto them. The flakes are drawn in a fixed layer over the page,
// fly out and fade in under a second, then remove themselves. Nothing happens outside Christmas.
// It plays for everyone, whatever their system's reduce-motion setting (owner decision 2026-12-02).
import { liveEvent } from '../../contracts/events';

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

// the elements that give off ice crystals when the mouse moves onto them
const HOVER =
  'button, a.dl-btn, .dl-gcard, .dl-mode, [role="button"], .eb-copy, .ep-code';
// a few small crystals rising off the top edge of an element, quick and light
function crystals(target) {
  const { document } = globalThis;
  const r = target.getBoundingClientRect();
  if (!r.width) return;
  const layer = document.createElement('div');
  layer.setAttribute('aria-hidden', 'true');
  layer.style.cssText =
    'position:fixed;left:0;top:0;width:0;height:0;z-index:60;pointer-events:none';
  document.body.appendChild(layer);
  const count = 5;
  let left = count;
  for (let i = 0; i < count; i++) {
    const c = document.createElement('span');
    const x = r.left + r.width * (0.12 + Math.random() * 0.76);
    const y = r.top + 2 + Math.random() * 6;
    const size = 8 + Math.random() * 6;
    c.textContent = i % 3 === 2 ? '✦' : '❄';
    c.style.cssText =
      'position:absolute;line-height:1;color:#ffffff;text-shadow:0 0 6px rgba(160,210,255,.95),0 0 12px rgba(214,187,255,.7);' +
      'left:' +
      x +
      'px;top:' +
      y +
      'px;font-size:' +
      size +
      'px';
    layer.appendChild(c);
    const dx = (Math.random() - 0.5) * 30;
    const dy = -(18 + Math.random() * 22);
    c.animate(
      [
        {
          transform: 'translate(-50%,-50%) scale(.2) rotate(0deg)',
          opacity: 0,
        },
        {
          transform: 'translate(-50%,-50%) scale(1) rotate(40deg)',
          opacity: 1,
          offset: 0.3,
        },
        {
          transform:
            'translate(calc(-50% + ' +
            dx +
            'px), calc(-50% + ' +
            dy +
            'px)) scale(.6) rotate(120deg)',
          opacity: 0,
        },
      ],
      {
        duration: 700 + Math.random() * 300,
        delay: i * 40,
        easing: 'ease-out',
        fill: 'backwards',
      },
    )
      .finished.catch(() => {})
      .then(() => {
        if (--left === 0) layer.remove();
      });
  }
}

// Christmas only: ice crystals drift off buttons and cards as the mouse moves onto them (mouse
// only, at most once a second per element). Returns a function that switches it off again.
export function xmasHover() {
  const { document } = globalThis;
  if (!document || liveEvent()?.event.id !== 'christmas') return () => {};
  const last = new WeakMap();
  const over = (e) => {
    if (e.pointerType !== 'mouse') return;
    const el = e.target.closest && e.target.closest(HOVER);
    if (!el || (e.relatedTarget && el.contains(e.relatedTarget))) return;
    const now = Date.now();
    if (now - (last.get(el) || 0) < 1000) return;
    last.set(el, now);
    crystals(el);
  };
  document.addEventListener('pointerover', over);
  return () => document.removeEventListener('pointerover', over);
}
