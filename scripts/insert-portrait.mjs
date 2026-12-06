import fs from "node:fs";

const [, , file, portrait] = process.argv;
const SIZE = { hologram: "max-w-[420px]", desk: "max-w-[440px]", thinking: "max-w-[250px]", standing: "max-w-[200px]" };
let s = fs.readFileSync(file, "utf8");

const re = /<div className="lg:col-span-5"\s*>\s*\n(\s*)<div className="([^"]*)"/;
const m = s.match(re);
if (!m) {
  console.error(`${file}: hero column not found`);
  process.exit(1);
}
const indent = m[1];
const cardClass = m[2].replace(/\btext-right\b/, "text-start");
s = s.replace(
  re,
  `<div className="relative lg:col-span-5">\n${indent}<PagePortrait portrait="${portrait}" alt={portraitAlt} priority className="${SIZE[portrait]}" />\n${indent}<div className="relative z-10 -mt-24 backdrop-blur ${cardClass}"`
);
if (!s.includes('import PagePortrait from "@/components/PagePortrait";')) {
  s = s.replace('import { DISPLAY_PHONE, WHATSAPP_NUMBER } from "@/lib/nav";', 'import { DISPLAY_PHONE, WHATSAPP_NUMBER } from "@/lib/nav";\nimport PagePortrait from "@/components/PagePortrait";');
}
fs.writeFileSync(file, s);
console.log(`${file}: portrait ${portrait}`);
