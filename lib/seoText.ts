// One place for the two lengths Google actually shows. The publishing gate in
// sanity/actions/PublishAndTranslateAction.tsx blocks a post that breaks them,
// and this clamp is the backstop so a stored description can never overflow the
// meta tag even if a document was written before the gate existed.
export const TITLE_MAX = 70;
export const DESCRIPTION_MAX = 155;

export function clampText(input: string | undefined | null, max: number): string {
  const text = (input ?? "").replace(/\s+/g, " ").trim();
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const boundary = cut.lastIndexOf(" ");
  const body = boundary > max * 0.6 ? cut.slice(0, boundary) : cut;
  return `${body.replace(/[\s,;:.،؛-]+$/, "")}…`;
}

export const clampDescription = (input: string | undefined | null) => clampText(input, DESCRIPTION_MAX);
