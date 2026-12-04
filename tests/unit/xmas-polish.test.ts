import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  EVENTS,
  eventEndLabel,
  eventLastDay,
  windowOf,
} from '../../src/contracts/events';
import { xmasCountdown } from '../../src/components/site/SiteFooter.jsx';
import {
  dialogKey,
  restoreFocus,
} from '../../src/components/home/SantaFlyby.jsx';
import {
  prefersReducedMotion,
  xmasBurst,
} from '../../src/components/home/xmasBurst.js';
import WinterBoss from '../../src/components/home/WinterBoss.jsx';

describe('event end label', () => {
  it('follows the event windows', () => {
    expect(eventLastDay('christmas', 2026)).toEqual([12, 26]);
    expect(eventEndLabel('christmas', 2026)).toBe('Dec 26');
    expect(eventEndLabel('newyear', 2026)).toBe('Jan 6');
    // Easter moves: Easter Monday 2026 is Apr 6, 2027 is Mar 29
    expect(eventEndLabel('easter', 2026)).toBe('Apr 6');
    expect(eventEndLabel('easter', 2027)).toBe('Mar 29');
  });

  it('is the day before the exclusive end of the window', () => {
    for (const event of EVENTS) {
      const { endsAt } = windowOf(event, 2026);
      const lastDay = new Date(endsAt - 1).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        timeZone: 'Europe/Vienna',
      });
      expect(eventEndLabel(event.id, 2026)).toBe(lastDay);
    }
  });

  it('ends the footer countdown on the same day', () => {
    expect(xmasCountdown(Date.parse('2026-12-26T12:00:00Z'))).toBe(
      'Merry Christmas',
    );
    expect(xmasCountdown(Date.parse('2026-12-27T12:00:00Z'))).toBeNull();
  });

  it('is what the Winter Boss promises, with no clock read while rendering', () => {
    const now = vi.spyOn(Date, 'now');
    const html = renderToStaticMarkup(
      h(WinterBoss, { boss: { hp: 150, hits: 38, defeatedAt: null } }),
    );
    expect(html).toContain('bring him down before Dec 26.');
    expect(now).not.toHaveBeenCalled();
    now.mockRestore();
  });
});

describe('Santa reward dialog keys', () => {
  const a = { name: 'copy' };
  const b = { name: 'use' };
  const c = { name: 'later' };
  const items = [a, b, c];
  const tab = (shiftKey = false) => ({ key: 'Tab', shiftKey });

  it('closes on Escape', () => {
    expect(dialogKey({ key: 'Escape' }, items, b)).toBe('close');
  });

  it('keeps Tab inside the dialog', () => {
    expect(dialogKey(tab(), items, c)).toBe(a);
    expect(dialogKey(tab(true), items, a)).toBe(c);
    expect(dialogKey(tab(), items, a)).toBeNull();
    expect(dialogKey(tab(true), items, b)).toBeNull();
    // focus that slipped out is pulled back in
    expect(dialogKey(tab(), items, { name: 'page' })).toBe(a);
    expect(dialogKey({ key: 'Enter' }, items, a)).toBeNull();
  });

  it('gives focus back on close, if the element is still there', () => {
    const focus = vi.fn();
    expect(restoreFocus({ isConnected: true, focus })).toBe(true);
    expect(focus).toHaveBeenCalledWith({ preventScroll: true });
    const gone = vi.fn();
    expect(restoreFocus({ isConnected: false, focus: gone })).toBe(false);
    expect(gone).not.toHaveBeenCalled();
    expect(restoreFocus(null)).toBe(false);
  });
});

describe('reduced motion', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it('skips the burst for people who asked for it', () => {
    vi.useFakeTimers();
    vi.setSystemTime(Date.parse('2026-12-10T12:00:00Z'));
    const appendChild = vi.fn();
    const node = () => ({
      style: {},
      setAttribute: () => {},
      appendChild: () => {},
      remove: () => {},
      animate: () => ({ finished: Promise.resolve() }),
    });
    vi.stubGlobal('document', { body: { appendChild }, createElement: node });
    const target = {
      getBoundingClientRect: () => ({ left: 0, top: 0, width: 10, height: 10 }),
    };
    // control: without the setting the burst is drawn
    vi.stubGlobal('matchMedia', () => ({ matches: false }));
    xmasBurst(target);
    expect(appendChild).toHaveBeenCalledTimes(1);
    appendChild.mockClear();
    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    expect(prefersReducedMotion()).toBe(true);
    xmasBurst(target);
    expect(appendChild).not.toHaveBeenCalled();
  });

  it('is off on the server', () => {
    expect(prefersReducedMotion()).toBe(false);
  });
});
