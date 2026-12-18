import Image from "next/image";
import { cx } from "@/components/ui";

export default function BrowserFrame({
  src,
  width,
  height,
  alt,
  domain,
  sizes,
  priority,
  className,
}: {
  src: string;
  width: number;
  height: number;
  alt: string;
  domain: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={cx("overflow-hidden rounded-2xl border border-white/10 bg-night-900 shadow-[0_40px_90px_-30px_rgb(0_0_0/0.9)]", className)}>
      <div className="flex items-center gap-3 border-b border-white/[0.08] bg-night-800/80 px-4 py-2.5" dir="ltr">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
        </span>
        <span className="flex-1 truncate rounded-full bg-white/[0.06] px-3 py-1 text-center font-mono text-[11px] text-white/60">{domain}</span>
      </div>
      <Image src={src} alt={alt} width={width} height={height} sizes={sizes} priority={priority} className="block h-auto w-full" />
    </div>
  );
}
