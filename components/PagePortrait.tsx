import Image from "next/image";
import Tilt3D from "./Tilt3D";
import { cx } from "./ui";

export const PORTRAITS = {
  hologram: { src: "/amr/amr-hologram.webp", width: 921, height: 1000 },
  desk: { src: "/amr/amr-desk.webp", width: 1192, height: 1000 },
  thinking: { src: "/amr/amr-thinking.webp", width: 463, height: 900 },
  standing: { src: "/amr/amr-standing.webp", width: 329, height: 900 },
} as const;

export type PortraitKey = keyof typeof PORTRAITS;

export default function PagePortrait({
  portrait,
  alt,
  className,
  priority,
}: {
  portrait: PortraitKey;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  const p = PORTRAITS[portrait];
  return (
    <Tilt3D className={cx("relative mx-auto w-full", className)} max={8}>
      <div aria-hidden className="absolute inset-x-[8%] bottom-[6%] top-[18%] rounded-full bg-[radial-gradient(closest-side,rgb(52_211_153/0.28),transparent)] [transform:translateZ(-50px)]" />
      <div aria-hidden className="absolute inset-x-[4%] bottom-0 h-10 rounded-[100%] border border-brand-400/25 [transform:rotateX(70deg)_translateZ(-20px)]" />
      <Image
        src={p.src}
        alt={alt}
        width={p.width}
        height={p.height}
        sizes="(min-width: 1024px) 480px, 80vw"
        loading={priority ? "eager" : "lazy"}
        className="relative h-auto w-full drop-shadow-[0_25px_35px_rgb(0_0_0/0.55)] [mask-image:linear-gradient(to_top,transparent,#000_10%)] [transform:translateZ(40px)]"
      />
    </Tilt3D>
  );
}
