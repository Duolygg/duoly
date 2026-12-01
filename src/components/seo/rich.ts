// Copy with **bold** service names and [links](/path), escaped for set:html.
// Internal links start with a slash. A cited outside source uses its full
// https address and opens with rel="noopener".
const escape = (text: string) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
export const rich = (text: string) =>
  escape(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, '<a href="$2">$1</a>')
    .replace(
      /\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g,
      '<a href="$2" rel="noopener">$1</a>',
    );
/**
 * The same copy as a reader sees it, without the markup: for structured data
 * that has to repeat the visible text word for word (FAQPage answers).
 */
export const plain = (text: string) =>
  text
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/\[([^\]]+)\]\((?:\/|https:\/\/)[^)\s]*\)/g, '$1');
