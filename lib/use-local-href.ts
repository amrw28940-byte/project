"use client";

import { useLocale } from "next-intl";
import { getPathname } from "@/i18n/navigation";
import { isAvailable, type Locale, type StaticPathname } from "@/i18n/routing";

export function useLocalHref() {
  const locale = useLocale() as Locale;
  return (href: StaticPathname) => getPathname({ locale: isAvailable(href, locale) ? locale : "ar", href });
}
