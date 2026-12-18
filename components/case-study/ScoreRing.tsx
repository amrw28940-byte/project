import { cx } from "@/components/ui";

const RADIUS = 42;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function ScoreRing({ score, label, size = "md" }: { score: number; label: string; size?: "sm" | "md" | "lg" }) {
  const offset = CIRCUMFERENCE * (1 - score / 100);
  return (
    <figure className="flex flex-col items-center gap-2 text-center">
      <div
        className={cx(
          "relative grid place-items-center",
          size === "sm" && "size-16",
          size === "md" && "size-20",
          size === "lg" && "size-28 sm:size-32"
        )}
      >
        <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90" aria-hidden>
          <circle cx="50" cy="50" r={RADIUS} fill="rgb(12 206 107 / 0.1)" stroke="rgb(12 206 107 / 0.18)" strokeWidth="8" />
          <circle
            cx="50"
            cy="50"
            r={RADIUS}
            fill="none"
            stroke="#0cce6b"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={offset}
          />
        </svg>
        <span
          className={cx(
            "relative font-mono font-semibold text-[#0cce6b]",
            size === "sm" && "text-lg",
            size === "md" && "text-2xl",
            size === "lg" && "text-4xl sm:text-5xl"
          )}
          dir="ltr"
        >
          {score}
        </span>
      </div>
      <figcaption className="max-w-[7.5rem] text-xs font-medium leading-5 text-white/80">{label}</figcaption>
    </figure>
  );
}

export function AgenticBadge({ value, label }: { value: string; label: string }) {
  return (
    <figure className="flex flex-col items-center gap-2 text-center">
      <div className="flex h-20 items-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0cce6b]/12 px-3.5 py-1.5 font-mono text-sm font-semibold text-[#0cce6b] ring-1 ring-inset ring-[#0cce6b]/30" dir="ltr">
          {value}
          <span aria-hidden className="size-2 rounded-full bg-[#0cce6b]" />
        </span>
      </div>
      <figcaption className="max-w-[7.5rem] text-xs font-medium leading-5 text-white/80">{label}</figcaption>
    </figure>
  );
}
