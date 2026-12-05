import Link from "next/link";
import { ArrowLeft, ArrowUpLeft } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

export function cx(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx("mx-auto w-full max-w-7xl px-5 sm:px-8", className)}>{children}</div>;
}

type ButtonVariant = "primary" | "ghost" | "outline";
type ButtonSize = "md" | "lg";

const BUTTON_BASE =
  "group/btn relative inline-flex items-center justify-center gap-2.5 rounded-full font-semibold whitespace-nowrap transition-[transform,background-color,box-shadow,color,border-color] duration-300 ease-out-expo active:scale-[0.98]";

const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-400 text-night-950 shadow-[0_0_0_1px_rgb(110_231_183/0.4),0_10px_40px_-10px_rgb(52_211_153/0.7)] hover:bg-brand-300 hover:shadow-[0_0_0_1px_rgb(110_231_183/0.6),0_14px_50px_-8px_rgb(52_211_153/0.85)]",
  ghost: "bg-white/[0.06] text-white ring-1 ring-inset ring-white/12 backdrop-blur hover:bg-white/[0.1] hover:ring-white/25",
  outline: "text-night-900 ring-1 ring-inset ring-night-900/15 hover:ring-night-900/35 hover:bg-night-900/[0.03]",
};

const BUTTON_SIZES: Record<ButtonSize, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-7 text-base",
};

type ButtonLinkProps = Omit<ComponentProps<"a">, "href"> & {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  external?: boolean;
};

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  external,
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  const classes = cx(BUTTON_BASE, BUTTON_VARIANTS[variant], BUTTON_SIZES[size], className);
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-2 rounded-full border border-brand-400/25 bg-brand-400/[0.07] px-3.5 py-1.5 text-xs font-medium tracking-wide text-brand-300",
        className
      )}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-brand-400 shadow-[0_0_10px_2px_rgb(52_211_153/0.7)]" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "start",
  className,
  id,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  align?: "start" | "center";
  className?: string;
  id?: string;
}) {
  return (
    <div
      className={cx(
        "reveal flex flex-col gap-5",
        align === "center" ? "mx-auto max-w-3xl items-center text-center" : "max-w-2xl items-start",
        className
      )}
    >
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 id={id} className="text-3xl font-bold leading-[1.25] tracking-tight text-white text-balance sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {lead ? <p className="text-base leading-8 text-muted sm:text-lg text-pretty">{lead}</p> : null}
    </div>
  );
}

export function ForwardArrow({ className, group = "btn" }: { className?: string; group?: "btn" | "card" }) {
  return (
    <ArrowLeft
      aria-hidden
      className={cx(
        "size-4 shrink-0 transition-transform duration-300 ltr:-scale-x-100",
        group === "btn"
          ? "rtl:group-hover/btn:-translate-x-1 ltr:group-hover/btn:translate-x-1"
          : "rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1",
        className
      )}
    />
  );
}

export function OutArrow({ className }: { className?: string }) {
  return <ArrowUpLeft aria-hidden className={cx("ltr:-scale-x-100", className)} />;
}
