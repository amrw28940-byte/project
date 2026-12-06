import fs from "node:fs";

const pages = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync("content/pages");
let bad = 0;
for (const page of pages) {
  const dir = `content/pages/${page}`;
  const ar = JSON.parse(fs.readFileSync(`${dir}/ar.json`, "utf8"));
  const arKeys = Object.keys(ar.t);
  for (const file of fs.readdirSync(dir).filter((f) => f !== "ar.json")) {
    const c = JSON.parse(fs.readFileSync(`${dir}/${file}`, "utf8"));
    const missing = arKeys.filter((k) => !(k in c.t));
    const extra = Object.keys(c.t).filter((k) => !(k in ar.t));
    const placeholders = arKeys.filter((k) => (ar.t[k].match(/\{\d+\}/g) || []).length !== ((c.t[k] || "").match(/\{\d+\}/g) || []).length);
    const faq = ar.faq.length !== c.faq.length;
    const arabic = Object.entries(c.t).filter(([, v]) => /[؀-ۿ]/.test(v)).map(([k]) => k);
    const problems = [missing.length && `missing ${missing.join(",")}`, extra.length && `extra ${extra.join(",")}`, placeholders.length && `placeholders ${placeholders.join(",")}`, faq && `faq ${c.faq.length}/${ar.faq.length}`, arabic.length && `arabic left ${arabic.join(",")}`].filter(Boolean);
    if (problems.length) bad++;
    console.log(`${problems.length ? "✗" : "✓"} ${page}/${file}${problems.length ? " " + problems.join(" | ") : ""}`);
  }
}
process.exit(bad ? 1 : 0);
