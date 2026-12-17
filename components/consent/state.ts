export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-WQ5X5FHX";
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";
export const YM_ID = process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID || "";

export const HAS_OPTIONAL_SERVICES = Boolean(GTM_ID || GA_ID || YM_ID);
export const CONSENT_COOKIE = "cookie_consent";
export const OPEN_EVENT = "open-cookie-settings";

export type Choice = "all" | "necessary";

export function readConsent(): Choice | null {
  if (typeof document === "undefined") return null;
  const value = document.cookie.split("; ").find((c) => c.startsWith(`${CONSENT_COOKIE}=`))?.split("=")[1];
  return value === "all" || value === "necessary" ? value : null;
}

export function consentPending() {
  return HAS_OPTIONAL_SERVICES && readConsent() === null;
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}
