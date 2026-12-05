import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ["react-icons", "lucide-react", "framer-motion"],
  },

  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2678400,
    // مطلوبة في Next 16: الجودات المسموح بها فقط
    qualities: [70, 75, 80],
    // المقالات بتستخدم صور Sanity فقط؛ منع استخدام الـ optimizer لأي دومين تاني
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },

  compress: true,

  // روابط *.vercel.app الخاصة بنسخة الإنتاج تتحول للدومين الأساسي.
  // الشرط على VERCEL_ENV علشان روابط الـ Preview تفضل شغالة.
  async redirects() {
    if (process.env.VERCEL_ENV !== "production") return [];
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?<sub>.+)\\.vercel\\.app" }],
        destination: "https://amrsalm.com/:path*",
        permanent: true,
      },
    ];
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

export default nextConfig;