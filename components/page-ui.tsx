import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { Container, Eyebrow, cx } from "@/components/ui";

export function Section({
  id,
  tone = "dark",
  className,
  children,
}: {
  id?: string;
  tone?: "dark" | "deep" | "panel";
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={cx(
        "relative py-20 text-white sm:py-28",
        tone === "dark" && "bg-night-950",
        tone === "deep" && "bg-night-900",
        tone === "panel" && "overflow-hidden bg-night-900",
        className
      )}
    >
      {tone === "panel" ? (
        <div aria-hidden className="bg-grid absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,transparent,#000_25%,#000_75%,transparent)]" />
      ) : null}
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <Container className="relative">{children}</Container>
    </section>
  );
}

export function Heading({
  eyebrow,
  title,
  lead,
  align = "center",
  as: Tag = "h2",
  className,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  align?: "center" | "start";
  as?: "h2" | "h3";
  className?: string;
}) {
  return (
    <div
      className={cx(
        "reveal mb-12 flex flex-col gap-5",
        align === "center" ? "mx-auto max-w-3xl items-center text-center" : "max-w-3xl items-start",
        className
      )}
    >
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <Tag className="text-3xl font-bold leading-[1.25] tracking-tight text-balance sm:text-4xl lg:text-[2.6rem]">{title}</Tag>
      {lead ? <p className="text-base leading-8 text-muted sm:text-lg">{lead}</p> : null}
    </div>
  );
}

export function Accent({ children }: { children: ReactNode }) {
  return <span className="text-gradient">{children}</span>;
}

export function Card({ className, children, active }: { className?: string; children: ReactNode; active?: boolean }) {
  return (
    <div
      className={cx(
        "rounded-card border p-6 transition-colors duration-300 sm:p-7",
        active ? "border-brand-400/40 bg-brand-400/[0.06]" : "border-white/[0.08] bg-white/[0.02]",
        className
      )}
    >
      {children}
    </div>
  );
}

export function CheckItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cx("flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 text-sm leading-7 text-white/85", className)}>
      <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-brand-400/15 text-brand-300">
        <Check aria-hidden className="size-3.5" strokeWidth={2.5} />
      </span>
      <span>{children}</span>
    </div>
  );
}

export function TabButton({
  active,
  onClick,
  children,
  className,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cx(
        "flex w-full items-center justify-between gap-3 rounded-2xl border p-4 text-start text-sm font-semibold transition-all duration-300",
        active
          ? "border-brand-400/50 bg-brand-400/[0.08] text-white shadow-[0_0_0_1px_rgb(52_211_153/0.15),0_20px_50px_-30px_rgb(52_211_153/0.6)]"
          : "border-white/[0.08] bg-white/[0.02] text-white/70 hover:border-white/20 hover:text-white",
        className
      )}
    >
      {children}
    </button>
  );
}

export function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cx("inline-flex items-center gap-1.5 rounded-full border border-brand-400/25 bg-brand-400/[0.07] px-3 py-1 text-xs font-medium text-brand-300", className)}>
      {children}
    </span>
  );
}
