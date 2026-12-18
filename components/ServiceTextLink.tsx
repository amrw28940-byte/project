import Link from "next/link";

/**
 * Renders a string with one phrase already inside it turned into an internal link.
 * If the phrase is not in the text, the string renders unchanged, so the same
 * shared component is safe on every locale that uses the page.
 */
export default function ServiceTextLink({
  text,
  anchor,
  href,
}: {
  text: string;
  anchor: string;
  href?: string;
}) {
  const at = href ? text.indexOf(anchor) : -1;
  if (!href || at === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <Link href={href} className="text-brand-300 underline underline-offset-4 hover:text-brand-200">
        {anchor}
      </Link>
      {text.slice(at + anchor.length)}
    </>
  );
}
