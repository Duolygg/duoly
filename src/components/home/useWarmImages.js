import React from 'react';

/**
 * Start a drifting strip's images loading before it scrolls into view.
 *
 * The review and payment strips skip rendering until they come near the viewport
 * (offscreen.css, `content-visibility: auto`). A `loading="lazy"` image inside a skipped strip has
 * no layout, so the browser's lazy loader never sees it coming: the badges and avatars only began
 * downloading once the strip was already on screen and popped in one by one, which read as a
 * flicker. This watches the section around the strip, which is always laid out, and once it is
 * about one and a half screens away returns `'eager'` so every image in it starts loading. Until
 * then it stays `'lazy'`, so nothing loads early for a visitor who never scrolls that far.
 *
 * Returns [ref for the section, loading value for its images].
 */
export function useWarmImages(margin = '150% 0px') {
  const ref = React.useRef(null);
  const [loading, setLoading] = React.useState('lazy');
  React.useEffect(() => {
    const el = ref.current;
    // globalThis: this helper is plain JS and runs before the browser globals are certain
    const Observer = globalThis.IntersectionObserver;
    if (!el || typeof Observer === 'undefined') {
      setLoading('eager');
      return undefined;
    }
    const io = new Observer(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        setLoading('eager');
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return [ref, loading];
}
