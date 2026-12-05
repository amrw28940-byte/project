import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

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
  ...Object.entries(CITY_SLUGS).map(([old, slug]) => ({
    source: `/websitedesigncompany${old}`,
    destination: `/ar/web-design-company-${slug}`,
  })),
  { source: "/ar/services/vidioai", destination: "/ar/services/ai-video" },
].map((r) => ({ ...r, statusCode: 301 as const }));

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ["react-icons", "lucide-react", "framer-motion"],
    globalNotFound: true,
  },

  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2678400,
    qualities: [70, 75, 80],
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },

  compress: true,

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
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
