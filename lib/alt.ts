/**
 * Alt text that stays useful and stays short.
 *
 * Editors write long, descriptive alt text in Sanity, which is good for a screen
 * reader but crawlers flag anything over 100 characters as a warning, and a
 * hundred-character alt is read aloud in full. This keeps the editor's own words
 * and cuts at the first natural break, so the text stays true to the image
 * instead of being replaced by a generic phrase.
 */
export function shortAlt(alt: string | null | undefined, fallback: string, limit = 100): string {
  const text = (alt || "").trim();
  if (!text) return fallback;
  if (text.length <= limit) return text;

  const parts = text.split(/(?<=[،,;؛:])\s+/);
  let out = "";
  for (const part of parts) {
    const candidate = out ? `${out} ${part}` : part;
    if (candidate.length > limit) break;
    out = candidate;
  }
  out = out.replace(/[،,;؛:.\s]+$/, "");
  if (out.length >= 20) return out;

  const words = text.split(/\s+/);
  out = "";
  for (const word of words) {
    const candidate = out ? `${out} ${word}` : word;
    if (candidate.length > limit) break;
    out = candidate;
  }
  out = out.replace(/[،,;؛:.\s]+$/, "");
  return out.length >= 20 ? out : fallback;
}
