import type { SanityClient } from "sanity";

export const TRANSLATION_LOCALES = [
  { id: "en", title: "English" },
  { id: "fr", title: "Français" },
  { id: "de", title: "Deutsch" },
  { id: "es", title: "Español" },
  { id: "it", title: "Italiano" },
  { id: "ru", title: "Русский" },
] as const;

export type TranslationResponse = { documentId: string; slug: string; created: boolean };

export const publishedId = (id: string) => id.replace(/^drafts\./, "");

export const isArabicPost = (doc: { language?: string } | null | undefined) => !doc?.language || doc.language === "ar";

export async function requestTranslation(client: SanityClient, id: string, locale: string): Promise<TranslationResponse> {
  const token = client.config().token;
  const res = await fetch("/api/translate", {
    method: "POST",
    headers: { "content-type": "application/json", ...(token ? { authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify({ documentId: publishedId(id), locale }),
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401) throw new Error("غير مصرح: سجّل الدخول بحساب Administrator أو Editor");
  if (!res.ok || !data.ok) throw new Error(data.error || `HTTP ${res.status}`);
  return data as TranslationResponse;
}
