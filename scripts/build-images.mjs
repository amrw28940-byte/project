import { mkdir, readdir, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { IMAGE_WIDTHS } from "../lib/imageWidths.mjs";

const PUBLIC = fileURLToPath(new URL("../public", import.meta.url));
const OUT = path.join(PUBLIC, "_img");

await rm(OUT, { recursive: true, force: true });

const entries = await readdir(PUBLIC, { recursive: true, withFileTypes: true });
const files = entries
  .filter((e) => e.isFile() && /\.(webp|png|jpe?g)$/i.test(e.name))
  .map((e) => path.relative(PUBLIC, path.join(e.parentPath, e.name)));

for (const file of files) {
  for (const width of IMAGE_WIDTHS) {
    const target = path.join(OUT, String(width), `${file}.webp`);
    await mkdir(path.dirname(target), { recursive: true });
    await sharp(path.join(PUBLIC, file)).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 75 }).toFile(target);
  }
}

console.log(`build-images: ${files.length} images, ${IMAGE_WIDTHS.length} widths`);
