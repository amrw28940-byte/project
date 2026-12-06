import type { ReactNode } from "react";
import { Container } from "@/components/ui";

export default function LegalPage({ title, updated, children }: { title: string; updated?: string; children: ReactNode }) {
  return (
    <div className="bg-night-950 pb-24 pt-[68px] text-white">
      <Container className="max-w-3xl pt-16 sm:pt-24">
        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        {updated ? <p className="mt-4 text-sm text-subtle">{updated}</p> : null}
        <div className="mt-10 flex flex-col gap-10 text-base leading-8 text-white/80 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-white [&_a]:text-brand-300 [&_a]:underline [&_a]:underline-offset-4 [&_ul]:mt-3 [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:ps-6">
          {children}
        </div>
      </Container>
    </div>
  );
}
