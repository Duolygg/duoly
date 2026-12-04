import React from 'react';

/** Copies text to the clipboard and resolves to whether it worked.
 *  Falls back to a hidden textarea for browsers without the async clipboard. */
export async function copyText(text) {
  try {
    await globalThis.navigator.clipboard.writeText(text);
    return true;
  } catch {
    const doc = globalThis.document;
    const field = doc.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    doc.body.appendChild(field);
    field.select();
    let ok;
    try {
      ok = doc.execCommand('copy');
    } catch {
      ok = false;
    }
    field.remove();
    return ok;
  }
}

/** Returns [copied, copy]. `copied` turns true for `ms` only after a copy that worked;
 *  the reset timer is cleared on unmount. */
export function useCopy(ms = 1800) {
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef(null);
  React.useEffect(() => () => globalThis.clearTimeout(timer.current), []);
  const copy = React.useCallback(
    async (text) => {
      const ok = await copyText(text);
      if (!ok) return false;
      setCopied(true);
      globalThis.clearTimeout(timer.current);
      timer.current = globalThis.setTimeout(() => setCopied(false), ms);
      return true;
    },
    [ms],
  );
  return [copied, copy];
}
