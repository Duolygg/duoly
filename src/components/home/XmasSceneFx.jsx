// The Christmas hero scene, alive (event-banner.css xfx-*): falling snow, a drifting aurora,
// twinkling string lights, the lantern and house windows glowing, smoke from the chimney and now
// and then a shooting star. It lies over the winter picture (public/assets/events/christmas-hero),
// and everything but the snow is placed in the picture's own coordinates, so it stays on the
// lights and the chimney however `background-size: cover` crops the picture.
//
// `posX` / `posY` are the picture's background-position (0..1) in the box this fills, matching
// event-banner.css: 0.62 / 1 behind the desktop hero, 0.76 / 0.5 in the phone card.
// The snow runs on one canvas, only while the scene is on screen and the tab is visible. It plays
// for everyone (owner decision 2026-12-02) except people who asked their system for reduced
// motion: they get the same snow as one still frame. (The CSS parts are event-banner.css's.)
import React from 'react';
import { prefersReducedMotion } from './xmasBurst';

const IMG_W = 1774;
const IMG_H = 887;

// [x, y] in the picture's pixels, measured on the original
const BULBS = [
  [1017, 630],
  [1072, 637],
  [1110, 626],
  [1145, 634],
  [1195, 650],
  [1226, 635],
  [1257, 631],
  [1307, 644],
  [1340, 628],
  [1362, 622],
  [1384, 626],
  [1460, 630],
];
const BRANCH = [
  [1415, 20],
  [1550, 18],
  [1625, 35],
  [1460, 45],
  [1655, 88],
  [1708, 110],
  [1745, 135],
  [1595, 150],
  [1520, 170],
  [1450, 168],
  [1395, 148],
  [105, 468],
];
const WINDOWS = [
  [880, 474],
  [782, 507],
  [813, 507],
  [860, 505],
  [896, 505],
  [937, 512],
];
const DOOR = [878, 510];
const LANTERN = [1563, 240];
const CHIMNEY = [817, 414];

const at = ([x, y]) => ({
  left: (x / IMG_W) * 100 + '%',
  top: (y / IMG_H) * 100 + '%',
});

function useSnow(canvas, root) {
  React.useEffect(() => {
    const el = canvas.current;
    const box = root.current;
    if (!el || !box) return undefined;
    const ctx = el.getContext('2d');
    if (!ctx) return undefined;
    const still = prefersReducedMotion();
    let flakes = [];
    let w = 0;
    let h = 0;
    let frame = 0;
    let visible = false;
    let last = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const make = (anywhere) => {
      const depth = Math.random();
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : -10,
        r: 0.8 + depth * 2.4,
        vy: 18 + depth * 42,
        sway: 8 + Math.random() * 18,
        phase: Math.random() * Math.PI * 2,
        a: 0.35 + depth * 0.55,
      };
    };
    const paint = () => {
      ctx.clearRect(0, 0, w, h);
      // every flake is white; only its opacity differs
      ctx.fillStyle = '#ffffff';
      for (const f of flakes) {
        ctx.globalAlpha = f.a;
        ctx.beginPath();
        ctx.arc(f.x + Math.sin(f.phase) * f.sway, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    // Keeps the flakes that are already falling when the box changes size (a phone's URL bar
    // showing or hiding resizes it all the time): x scales with the width, y stays where it is so
    // nothing jumps, and flakes are only added or dropped to keep the density.
    const size = () => {
      const nw = box.clientWidth;
      const nh = box.clientHeight;
      if (nw === w && nh === h) return;
      const sx = w ? nw / w : 1;
      w = nw;
      h = nh;
      el.width = Math.round(w * dpr);
      el.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      for (const f of flakes) f.x *= sx;
      const count = Math.min(170, Math.round((w * h) / 8500));
      if (flakes.length > count) flakes.length = count;
      while (flakes.length < count) flakes.push(make(true));
      // resizing a canvas clears it: a still scene draws itself again, a moving one on its next frame
      if (still) paint();
    };
    const draw = (now) => {
      frame = 0;
      if (!visible || document.hidden) return;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      for (const f of flakes) {
        f.y += f.vy * dt;
        f.phase += dt * 0.9;
        if (f.y - f.r > h) Object.assign(f, make(false));
      }
      paint();
      frame = requestAnimationFrame(draw);
    };
    const start = () => {
      if (!still && !frame && visible && !document.hidden) {
        last = 0;
        frame = requestAnimationFrame(draw);
      }
    };
    size();
    const resize = new ResizeObserver(size);
    resize.observe(box);
    if (still) return () => resize.disconnect();
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      start();
    });
    io.observe(box);
    const onVisibility = () => start();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [canvas, root]);
}

export default function XmasSceneFx({ posX, posY, className = '' }) {
  const root = React.useRef(null);
  const canvas = React.useRef(null);
  // where the picture is drawn inside this box, in px (background-size: cover)
  const [img, setImg] = React.useState(null);
  React.useEffect(() => {
    const box = root.current;
    if (!box) return undefined;
    const fit = () => {
      const W = box.clientWidth;
      const H = box.clientHeight;
      if (!W || !H) return setImg(null);
      // a stylesheet can place the picture per screen size, the way the background it sits on
      // is placed: --xfx-x / --xfx-y (0..1, like background-position %), --xfx-h (drawn
      // height in px, instead of cover) and --xfx-dy (px added to the top offset)
      const css = globalThis.getComputedStyle(box);
      const read = (name) => parseFloat(css.getPropertyValue(name));
      const cx = read('--xfx-x');
      const cy = read('--xfx-y');
      const ch = read('--xfx-h');
      const dy = read('--xfx-dy');
      const px = Number.isFinite(cx) ? cx : posX;
      const py = Number.isFinite(cy) ? cy : posY;
      const s = ch > 0 ? ch / IMG_H : Math.max(W / IMG_W, H / IMG_H);
      const dw = IMG_W * s;
      const dh = IMG_H * s;
      setImg({
        left: (W - dw) * px,
        top: (H - dh) * py + (Number.isFinite(dy) ? dy : 0),
        width: dw,
        height: dh,
      });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    return () => ro.disconnect();
  }, [posX, posY]);
  useSnow(canvas, root);
  return (
    <div ref={root} className={'xfx ' + className} aria-hidden="true">
      <div
        className="xfx-img"
        style={img ? { ...img, opacity: 1 } : { opacity: 0 }}
      >
        <div className="xfx-aurora">
          <span />
          <span />
        </div>
        <span className="xfx-star-path">
          <span className="xfx-star" />
        </span>
        {[0, 1, 2].map((i) => (
          <span
            key={'smoke' + i}
            className="xfx-smoke"
            style={{ ...at(CHIMNEY), animationDelay: i * 2 + 's' }}
          />
        ))}
        {WINDOWS.map((p, i) => (
          <span
            key={'win' + i}
            className="xfx-glow xfx-window"
            style={{ ...at(p), animationDelay: ((i * 0.7) % 3) + 's' }}
          />
        ))}
        <span className="xfx-glow xfx-door" style={at(DOOR)} />
        <span className="xfx-glow xfx-lantern" style={at(LANTERN)} />
        {BULBS.map((p, i) => (
          <span
            key={'bulb' + i}
            className="xfx-glow xfx-bulb"
            style={{
              ...at(p),
              animationDelay: ((i * 0.37) % 1.8).toFixed(2) + 's',
            }}
          />
        ))}
        {BRANCH.map((p, i) => (
          <span
            key={'branch' + i}
            className="xfx-glow xfx-bulb xfx-small"
            style={{
              ...at(p),
              animationDelay: ((i * 0.53) % 2.2).toFixed(2) + 's',
            }}
          />
        ))}
      </div>
      <canvas ref={canvas} className="xfx-snow" />
    </div>
  );
}
