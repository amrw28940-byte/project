import chromium from "@sparticuz/chromium";
import puppeteer, { type Browser } from "puppeteer-core";

export type Shot = { ok: true; buffer: Buffer } | { ok: false; reason: string; detail?: string };

let browserPromise: Promise<Browser> | null = null;

async function getBrowser(): Promise<Browser> {
  if (!browserPromise) {
    // The serverless Chromium build only unpacks the shared libraries it needs
    // (libnss3 and friends) when it believes it is running on Lambda, and Vercel does
    // not set the variables it looks for. Without this the launch dies with
    // "libnss3.so: cannot open shared object file". Tell it where it is, and point the
    // loader at the folder it will unpack into.
    if (!process.env.AWS_LAMBDA_JS_RUNTIME && !process.env.AWS_EXECUTION_ENV) {
      process.env.AWS_LAMBDA_JS_RUNTIME = "nodejs22.x";
      // Prepend rather than default: the platform already sets LD_LIBRARY_PATH, and the
      // browser only finds libnss3 in the folder the package unpacks when that folder
      // comes first.
      const libPath = "/tmp/al2023/lib";
      const existing = process.env.LD_LIBRARY_PATH;
      process.env.LD_LIBRARY_PATH = existing && existing.includes(libPath) ? existing : [libPath, existing].filter(Boolean).join(":");
      process.env.FONTCONFIG_PATH ??= "/tmp/fonts";
    }
    // Local runs point CHROME_PATH at an installed Chrome, whose flags differ from the
    // serverless build; in production the bundled binary supplies its own args.
    const custom = process.env.CHROME_PATH?.trim();
    const executablePath = custom || (await chromium.executablePath());
    const args = custom
      ? ["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu"]
      : [...chromium.args, "--no-sandbox", "--disable-dev-shm-usage"];
    // The serverless build ships chrome-headless-shell, so it must be launched in
    // "shell" mode; asking for plain headless starts the full-Chrome code path and
    // the launch fails. A local CHROME_PATH is a real Chrome, which wants true.
    browserPromise = puppeteer.launch({
      args,
      executablePath,
      headless: custom ? true : chromium.headless,
      protocolTimeout: 25_000,
    });
  }
  return browserPromise;
}

/** Renders an HTML document to a real PDF (selectable text), in memory. */
export async function renderPdf(html: string): Promise<Buffer | null> {
  let browser: Browser;
  try {
    browser = await getBrowser();
  } catch (error) {
    browserPromise = null;
    const detail = error instanceof Error ? error.message : String(error);
    console.error("[audit-render] browser launch failed:", detail);
    return null;
  }
  const page = await browser.newPage().catch(() => null);
  if (!page) return null;
  try {
    await page.setContent(html, { waitUntil: "networkidle0", timeout: 20_000 });
    // Wait for the Arabic webfont so the PDF is not laid out in a fallback face.
    await page.evaluate(() => document.fonts?.ready).catch(() => undefined);
    const buffer = await page.pdf({
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
      displayHeaderFooter: false,
      // Tagged output where the bundled Chromium supports it; older builds ignore it.
      tagged: true,
    } as Parameters<typeof page.pdf>[0]);
    return Buffer.from(buffer);
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    console.error("[audit-render] pdf render failed:", detail);
    return null;
  } finally {
    await page.close().catch(() => undefined);
  }
}

/** Renders the live page above the fold at one width. Never stores the image. */
export async function renderShot(
  url: string,
  width: number,
  height: number,
  format: "jpeg" | "png" = "jpeg"
): Promise<Shot> {
  let browser: Browser;
  try {
    browser = await getBrowser();
  } catch (error) {
    browserPromise = null;
    const detail = error instanceof Error ? error.message : String(error);
    console.error("[audit-render] browser launch failed:", detail);
    const probe = (() => {
      try {
        const fs = require("node:fs") as typeof import("node:fs");
        return [
          `ld=${process.env.LD_LIBRARY_PATH ?? "unset"}`,
          `al2023=${fs.existsSync("/tmp/al2023/lib") ? "yes" : "no"}`,
          `libs=${fs.existsSync("/tmp/al2023/lib") ? fs.readdirSync("/tmp/al2023/lib").slice(0, 5).join(",") : "-"}`,
          `tmp=${fs.readdirSync("/tmp").slice(0, 8).join(",")}`,
        ].join(" | ");
      } catch {
        return "probe failed";
      }
    })();
    return { ok: false, reason: "متصفح الرسم مش متاح على السيرفر دلوقتي.", detail: `${detail.slice(0, 240)} :: ${probe}` };
  }

  const page = await browser.newPage().catch(() => null);
  if (!page) return { ok: false, reason: "مقدرناش نفتح صفحة جديدة في المتصفح." };

  try {
    await page.setViewport({ width, height, deviceScaleFactor: 1, isMobile: width < 500, hasTouch: width < 500 });
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 12_000 });
    // Let fonts and the hero image settle; the page is already interactive by now.
    await new Promise((resolve) => setTimeout(resolve, 1200));
    const buffer = await page.screenshot({
      type: format,
      ...(format === "jpeg" ? { quality: 72 } : {}),
      clip: { x: 0, y: 0, width, height },
      captureBeyondViewport: false,
    });
    return { ok: true, buffer: Buffer.from(buffer) };
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    const timedOut = /timeout|timed out/i.test(message);
    return {
      ok: false,
      reason: timedOut ? "الصفحة ماردّتش في الوقت المسموح للرسم." : "الصفحة مش راضية تترسم في المتصفح.",
      detail: message.slice(0, 400),
    };
  } finally {
    await page.close().catch(() => undefined);
  }
}
