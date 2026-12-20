import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { AREAS } from "./content/areas";
import { DEVICE_SIZES, IMAGE_SIZES } from "./lib/imageWidths.mjs";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const CITY_SLUGS: Record<string, string> = {
  saudiarabia: "saudi-arabia",
  riyadh: "riyadh",
  jeddah: "jeddah",
  kuwait: "kuwait",
  uae: "uae",
  dubai: "dubai",
  sharjah: "sharjah",
  egypt: "egypt",
  cairo: "cairo",
  alexandria: "alexandria",
};

const OLD_AREA_SLUGS: Record<string, string> = {
  alrehab: "rehab",
  elshorouk: "shorouk",
  tenthofadan: "tenth-of-ramadan",
  shubraalkhaymah: "shubra-el-kheima",
};

const LEGACY_AREAS: Record<string, string> = {
  ...Object.fromEntries(Object.entries(CITY_SLUGS).map(([old, slug]) => [old, `web-design-company-${slug}`])),
  ...Object.fromEntries(AREAS.map((a) => [a.slug.replace(/-/g, ""), `web-design-company-${a.slug}`])),
  ...Object.fromEntries(Object.entries(OLD_AREA_SLUGS).map(([old, slug]) => [old, `web-design-company-${slug}`])),
};

const LEGACY_REDIRECTS = [
  { source: "/about", destination: "/ar/about" },
  { source: "/contact", destination: "/ar/contact" },
  { source: "/projects", destination: "/ar/projects" },
  { source: "/blog", destination: "/ar/blog" },
  { source: "/blog/:slug", destination: "/ar/blog/:slug" },
  { source: "/services/vidioai", destination: "/ar/services/ai-video" },
  {
    source: "/services/:service(nextjs|seo|shopify|wordpress|landing-pages)",
    destination: "/ar/services/:service",
  },
  ...Object.entries(LEGACY_AREAS).flatMap(([old, segment]) => [
    { source: `/websitedesigncompany${old}`, destination: `/ar/${segment}` },
    { source: `/:locale(ar|en|fr|de|es|it|ru)/websitedesigncompany${old}`, destination: `/ar/${segment}` },
  ]),
  { source: "/ar/services/vidioai", destination: "/ar/services/ai-video" },
].map((r) => ({ ...r, statusCode: 301 as const }));

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ["react-icons", "lucide-react", "framer-motion"],
    globalNotFound: true,
  },

  images: {
    loader: "custom",
    loaderFile: "./lib/imageLoader.ts",
    imageSizes: IMAGE_SIZES,
    deviceSizes: DEVICE_SIZES,
    qualities: [70, 75, 80],
  },

  compress: true,

  // The screenshot route launches a headless browser at runtime; these packages must
  // stay outside the bundle so the serverless binary is found where it is extracted.
  serverExternalPackages: ["@sparticuz/chromium", "puppeteer-core"],

  async redirects() {
    const redirects = [...LEGACY_REDIRECTS];
    if (process.env.VERCEL_ENV === "production") {
      redirects.unshift({
        source: "/:path*",
        has: [{ type: "host", value: "(?<sub>.+)\\.vercel\\.app" }],
        destination: "https://amrsalm.com/:path*",
        statusCode: 301,
      } as (typeof LEGACY_REDIRECTS)[number]);
    }
    return redirects;
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Origin-Trial",
            value:
              "AscrjOqCU6Z877AYlbdHQy1I/11TBwteuMRjIY/9eTGa7tPkWkvg6kzqj41j17O4q4i/ROxioPJJP0h6A1siKA0AAABieyJvcmlnaW4iOiJodHRwczovL3d3dy5hbXJzYWxtLmNvbTo0NDMiLCJmZWF0dXJlIjoiV2ViTUNQIiwiZXhwaXJ5IjoxODA2MzY0ODAwLCJpc1N1YmRvbWFpbiI6dHJ1ZX0=",
          },
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://pagead2.googlesyndication.com https://partner.googleadservices.com https://tpc.googlesyndication.com https://fundingchoicesmessages.google.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://cdn.sanity.io https://i.ytimg.com https://www.google-analytics.com https://www.googletagmanager.com https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net; font-src 'self' data:; connect-src 'self' https://*.sanity.io https://*.api.sanity.io https://www.google-analytics.com https://region1.google-analytics.com https://www.googletagmanager.com https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net; frame-src https://www.youtube-nocookie.com https://www.youtube.com https://googleads.g.doubleclick.net https://tpc.googlesyndication.com https://www.googletagmanager.com; media-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; upgrade-insecure-requests",
          },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        source: "/:all*(webp|png|jpg|jpeg|svg|avif|gif|ico|mp4|webm|woff2)",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
