import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { IMAGE_WIDTHS } from "../lib/imageWidths.mjs";

const PUBLIC = fileURLToPath(new URL("../public", import.meta.url));
const OUT = path.join(PUBLIC, "_img");

// A crawl reports any image file over 100 KB as too heavy. Screenshots of real
// websites carry a lot of text and stay above that even at quality 75, so each
// generated file steps its quality down until it fits, rather than softening
// every picture on the site.
const MAX_BYTES = 100_000;
const QUALITY_STEPS = [75, 70, 65, 60, 55, 50];

await rm(OUT, { recursive: true, force: true });

const entries = await readdir(PUBLIC, { recursive: true, withFileTypes: true });
const files = entries
  .filter((e) => e.isFile() && /\.(webp|png|jpe?g)$/i.test(e.name))
  .map((e) => path.relative(PUBLIC, path.join(e.parentPath, e.name)));

let heaviest = 0;
for (const file of files) {
  for (const width of IMAGE_WIDTHS) {
    const target = path.join(OUT, String(width), `${file}.webp`);
    await mkdir(path.dirname(target), { recursive: true });
    const source = path.join(PUBLIC, file);
    let buf = null;
    let w = width;
    for (let attempt = 0; attempt < 3; attempt += 1) {
      const base = sharp(source).rotate().resize({ width: w, withoutEnlargement: true });
      for (const quality of QUALITY_STEPS) {
        buf = await base.clone().webp({ quality }).toBuffer();
        if (buf.length <= MAX_BYTES) break;
      }
      if (buf.length <= MAX_BYTES) break;
      // Still too heavy at the lowest quality: trim the picture instead of softening it further.
      w = Math.round(w * 0.85);
    }
    await writeFile(target, buf);
    heaviest = Math.max(heaviest, buf.length);
  }
}

console.log(`build-images: ${files.length} images, ${IMAGE_WIDTHS.length} widths, largest ${Math.round(heaviest / 1024)} KB`);
