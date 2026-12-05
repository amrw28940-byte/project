import { IBM_Plex_Sans, IBM_Plex_Sans_Arabic } from "next/font/google";

export const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-plex-arabic",
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin", "cyrillic", "latin-ext"],
  weight: ["400", "700"],
  display: "swap",
  preload: false,
});

export const fontVariables = `${plexArabic.variable} ${plexSans.variable}`;
