import fs from "node:fs";

const [, , file] = process.argv;
let s = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");

function stripProp(src, name) {
  const re = new RegExp(`\\s${name}=\\{`, "g");
  let out = "";
  let last = 0;
  let m;
  while ((m = re.exec(src))) {
    let i = m.index + m[0].length;
    let depth = 1;
    while (depth && i < src.length) {
      if (src[i] === "{") depth++;
      else if (src[i] === "}") depth--;
      i++;
    }
    out += src.slice(last, m.index);
    last = i;
    re.lastIndex = i;
  }
  return out + src.slice(last);
}

s = s.replace(/import \{[^}]*\} from "framer-motion";\n/, "");
s = s.replace(/<motion\.(\w+)/g, "<$1").replace(/<\/motion\.(\w+)>/g, "</$1>");
for (const p of ["initial", "animate", "exit", "transition", "whileInView", "viewport", "whileHover", "whileTap", "layout"]) s = stripProp(s, p);
s = s.replace(/\slayout(?=[\s>])/g, "");
s = s.replace(/<AnimatePresence[^>]*>/g, "<>").replace(/<\/AnimatePresence>/g, "</>");
s = s.replace(/import \{ FAQS \} from "\.\/faqs";\n/, "");
s = s.replace(/= FAQS;/g, "= faq;");
s = s.replace(/FAQS\.map/g, "faq.map");
s = s.replace(/href="\/ar\/contact"/g, "href={contactHref}");
s = s.replace(/const whatsappNumber = "\d+";/, "const whatsappNumber = WHATSAPP_NUMBER;");
s = s.replace(/const displayPhone = "\d+";/, "const displayPhone = DISPLAY_PHONE;");
s = s.replace(
  /export default function (\w+)\(\)\s*\{/,
  `export default function $1({
  c,
  faq,
  contactHref,
  portraitAlt,
}: {
  c: Record<string, string>;
  faq: { q: string; a: string }[];
  contactHref: string;
  portraitAlt: string;
}) {`
);
s = s.replace(
  /^"use client";\n/,
  `"use client";\n\nimport { fmt } from "@/lib/fmt";\nimport { DISPLAY_PHONE, WHATSAPP_NUMBER } from "@/lib/nav";\n`
);
s = s
  .replace(/<(\w+)((?:\s*\n[ \t]*)+)(?=\S)/g, (m, tag, ws) => (/\n[ \t]*\n/.test(ws) ? "<" + tag + " " : m))
  .replace(/<(\w+) {2,}/g, "<$1 ");
fs.writeFileSync(file, s);
const left = ["motion.", "AnimatePresence", "FAQS", '"/ar/'].filter((k) => s.includes(k));
console.log(file, left.length ? `LEFT: ${left.join(", ")}` : "ok");
