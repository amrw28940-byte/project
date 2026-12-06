import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const [, , file, outJson, prefix = "t"] = process.argv;
if (!file || !outJson) {
  console.error("usage: node scripts/extract-page-text.mjs <file.tsx> <out.json> [prefix]");
  process.exit(1);
}

const AR = /[؀-ۿ]/;
const ENTITIES = { lt: "<", gt: ">", amp: "&", quot: '"', apos: "'", nbsp: " ", ldquo: "“", rdquo: "”", lsquo: "‘", rsquo: "’", hellip: "…", mdash: "—", ndash: "–" };
const decodeJsx = (str) =>
  str.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) =>
    e[0] === "#" ? String.fromCodePoint(e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)) : ENTITIES[e] ?? m
  );
const text = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);

const existing = fs.existsSync(outJson) ? JSON.parse(fs.readFileSync(outJson, "utf8")) : {};
const dict = { ...existing };
const byValue = new Map(Object.entries(dict).map(([k, v]) => [v, k]));
let n = Object.keys(dict).length;
const keyFor = (value) => {
  if (byValue.has(value)) return byValue.get(value);
  const key = `${prefix}${String(++n).padStart(3, "0")}`;
  dict[key] = value;
  byValue.set(value, key);
  return key;
};

const edits = [];
const outside = [];

function insideFunction(node) {
  for (let p = node.parent; p; p = p.parent) {
    if (ts.isFunctionDeclaration(p) || ts.isArrowFunction(p) || ts.isFunctionExpression(p) || ts.isMethodDeclaration(p)) return true;
  }
  return false;
}

function visit(node) {
  if (ts.isImportDeclaration(node)) return;

  if (ts.isJsxText(node)) {
    const raw = text.slice(node.pos, node.end);
    if (AR.test(raw)) {
      const lead = raw.match(/^\s*/)[0];
      const trail = raw.match(/\s*$/)[0];
      const core = decodeJsx(raw.slice(lead.length, raw.length - trail.length).replace(/\s*\n\s*/g, " "));
      const key = keyFor(core);
      const keepLead = lead.includes("\n") ? lead : lead ? '{" "}' : "";
      const keepTrail = trail.includes("\n") ? trail : trail ? '{" "}' : "";
      edits.push([node.pos, node.end, `${keepLead}{c.${key}}${keepTrail}`]);
      if (!insideFunction(node)) outside.push(core.slice(0, 40));
    }
    return;
  }

  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
    if (AR.test(node.text)) {
      const key = keyFor(node.text);
      const inJsxAttr = node.parent && ts.isJsxAttribute(node.parent);
      edits.push([node.getStart(sf), node.end, inJsxAttr ? `{c.${key}}` : `c.${key}`]);
      if (!insideFunction(node)) outside.push(node.text.slice(0, 40));
    }
    return;
  }

  if (ts.isTemplateExpression(node)) {
    const parts = [node.head.text, ...node.templateSpans.map((s) => s.literal.text)];
    if (parts.some((p) => AR.test(p))) {
      let template = node.head.text;
      node.templateSpans.forEach((s, i) => (template += `{${i}}` + s.literal.text));
      const key = keyFor(template);
      const args = node.templateSpans.map((s) => s.expression.getText(sf));
      const replacement = `fmt(c.${key}, ${args.join(", ")})`;
      edits.push([node.getStart(sf), node.end, replacement]);
      if (!insideFunction(node)) outside.push(template.slice(0, 40));
      return;
    }
  }

  ts.forEachChild(node, visit);
}
visit(sf);

edits.sort((a, b) => b[0] - a[0]);
let out = text;
for (const [s, e, r] of edits) out = out.slice(0, s) + r + out.slice(e);

fs.mkdirSync(path.dirname(outJson), { recursive: true });
fs.writeFileSync(outJson, JSON.stringify(dict, null, 2) + "\n");
fs.writeFileSync(file, out);
console.log(`${file}: ${edits.length} replacements, ${Object.keys(dict).length} keys`);
if (outside.length) console.log("OUTSIDE FUNCTION (needs manual move):", outside);
