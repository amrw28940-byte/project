// قالب صور المشاركة (Open Graph) — يُستخدم في opengraph-image للرئيسية والمقالات.
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE_NAME } from "./site";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

const assets = join(process.cwd(), "assets");

async function loadAssets() {
  const [bold, regular, logo] = await Promise.all([
    readFile(join(assets, "fonts/IBMPlexSansArabic-Bold.ttf")),
    readFile(join(assets, "fonts/IBMPlexSansArabic-Regular.ttf")),
    readFile(join(assets, "og-logo.png")),
  ]);
  return { bold, regular, logoSrc: `data:image/png;base64,${logo.toString("base64")}` };
}

type OgOptions = {
  title: string;
  eyebrow?: string;
  /** صورة خلفية اختيارية (مثلاً الصورة البارزة للمقال) */
  backgroundUrl?: string | null;
};

export async function renderOgImage({ title, eyebrow, backgroundUrl }: OgOptions) {
  const { bold, regular, logoSrc } = await loadAssets();
  const fontSize = title.length > 70 ? 50 : title.length > 40 ? 58 : 68;

  return new ImageResponse(
    (
      <div
        dir="rtl"
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: "#020617",
          fontFamily: "Plex Arabic",
        }}
      >
        {backgroundUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={backgroundUrl}
            alt=""
            width={1200}
            height={630}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : null}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            background: backgroundUrl
              ? "linear-gradient(90deg, rgba(2,6,23,0.55) 0%, rgba(2,6,23,0.92) 55%, rgba(2,6,23,0.98) 100%)"
              : "radial-gradient(circle at 85% 15%, rgba(16,185,129,0.35) 0%, rgba(2,6,23,0) 45%), radial-gradient(circle at 10% 90%, rgba(72,144,144,0.35) 0%, rgba(2,6,23,0) 50%), linear-gradient(135deg, #0F172A 0%, #020617 100%)",
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "row-reverse",
            alignItems: "center",
            width: "100%",
            height: "100%",
            padding: "64px 72px",
            gap: 56,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "flex-end",
              flex: 1,
              gap: 28,
            }}
          >
            {eyebrow ? (
              <div
                style={{
                  display: "flex",
                  color: "#6EE7B7",
                  fontSize: 28,
                  fontWeight: 400,
                  padding: "8px 22px",
                  borderRadius: 999,
                  border: "2px solid rgba(110,231,183,0.45)",
                  backgroundColor: "rgba(16,185,129,0.12)",
                }}
              >
                {eyebrow}
              </div>
            ) : null}
            <div
              style={{
                display: "flex",
                color: "#FFFFFF",
                fontSize,
                fontWeight: 700,
                lineHeight: 1.35,
                textAlign: "right",
              }}
            >
              {title}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                color: "#CBD5E1",
                fontSize: 30,
                fontWeight: 400,
              }}
            >
              <span style={{ color: "#10B981" }}>amrsalm.com</span>
              <span style={{ width: 10, height: 10, borderRadius: 999, backgroundColor: "#10B981" }} />
              <span>{SITE_NAME}</span>
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoSrc}
            alt=""
            width={240}
            height={320}
            style={{ borderRadius: 32, border: "4px solid rgba(16,185,129,0.6)", backgroundColor: "#FFFFFF" }}
          />
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Plex Arabic", data: bold, weight: 700, style: "normal" },
        { name: "Plex Arabic", data: regular, weight: 400, style: "normal" },
      ],
    }
  );
}

/** مصنع لصفحات ثابتة: export default ogImageRoute({ title, eyebrow }) في opengraph-image.tsx */
export function ogImageRoute(options: OgOptions) {
  return function Image() {
    return renderOgImage(options);
  };
}
