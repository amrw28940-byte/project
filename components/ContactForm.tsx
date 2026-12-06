"use client";

import type { FormEvent } from "react";
import { Mail } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { CONTACT_EMAIL, whatsappLink } from "@/lib/nav";

export type ContactLabels = {
  name: string;
  email: string;
  pkg: string;
  pkgNone: string;
  message: string;
  sendEmail: string;
  sendWhatsapp: string;
  note: string;
  subject: string;
};

const field =
  "w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-brand-400/60 focus:bg-white/[0.06]";

export default function ContactForm({ labels, packages }: { labels: ContactLabels; packages: string[] }) {
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const via = ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value;
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const pkg = String(data.get("pkg") || "");
    const message = String(data.get("message") || "").trim();
    const lines = [message, "", `${labels.name}: ${name}`];
    if (email) lines.push(`${labels.email}: ${email}`);
    if (pkg) lines.push(`${labels.pkg}: ${pkg}`);
    const body = lines.join("\n");

    if (via === "whatsapp") {
      window.open(whatsappLink(body), "_blank", "noopener,noreferrer");
      return;
    }
    const subject = labels.subject.replace("{name}", name);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm text-white/80">
          {labels.name}
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="flex flex-col gap-2 text-sm text-white/80">
          {labels.email}
          <input name="email" type="email" autoComplete="email" dir="ltr" className={field} />
        </label>
      </div>
      <label className="flex flex-col gap-2 text-sm text-white/80">
        {labels.pkg}
        <select name="pkg" defaultValue="" className={`${field} appearance-none`}>
          <option value="" className="bg-night-900">
            {labels.pkgNone}
          </option>
          {packages.map((p) => (
            <option key={p} value={p} className="bg-night-900">
              {p}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-2 text-sm text-white/80">
        {labels.message}
        <textarea name="message" required rows={5} className={`${field} resize-y`} />
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          value="email"
          className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-brand-400 px-6 text-sm font-semibold text-night-950 transition hover:bg-brand-300"
        >
          <Mail aria-hidden className="size-4" />
          {labels.sendEmail}
        </button>
        <button
          type="submit"
          value="whatsapp"
          className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-white/[0.06] px-6 text-sm font-semibold text-white ring-1 ring-inset ring-white/12 transition hover:bg-white/[0.1]"
        >
          <FaWhatsapp aria-hidden className="size-4" />
          {labels.sendWhatsapp}
        </button>
      </div>
      <p className="text-xs leading-6 text-subtle">{labels.note}</p>
    </form>
  );
}
