import type { Metadata, Viewport } from "next";
import "../globals.css";
import { SITE_NAME, SITE_URL, VERIFICATION } from "@/lib/site";
import { fontVariables } from "@/lib/fonts";

export const viewport: Viewport = {
  themeColor: "#040b17",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  verification: VERIFICATION,
};

export default function RootSelectorLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${fontVariables} h-full antialiased`}>
      <body className="min-h-full bg-night-950 font-sans text-white">{children}</body>
    </html>
  );
}
