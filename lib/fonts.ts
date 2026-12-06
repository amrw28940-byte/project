import { IBM_Plex_Sans_Arabic } from "next/font/google";
import localFont from "next/font/local";

export const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-plex-arabic",
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const plexCyrillic = localFont({
  variable: "--font-plex-sans",
  src: [{ path: "../assets/fonts/IBMPlexSans-Cyrillic.woff2", weight: "400 700", style: "normal" }],
  declarations: [{ prop: "unicode-range", value: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116" }],
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

export const fontVariables = `${plexArabic.variable} ${plexCyrillic.variable}`;
