"use client";

import dynamic from "next/dynamic";
import config from "@/sanity.config";

const NextStudio = dynamic(
  () => import("next-sanity/studio").then((mod) => mod.NextStudio),
  { ssr: false }
);

export default function StudioPage() {
  return (
    <div dir="ltr" style={{ position: "fixed", inset: 0, overflow: "auto", background: "#020617" }}>
      <NextStudio config={config} />
    </div>
  );
}