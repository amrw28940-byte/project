import fs from "node:fs";
import ts from "typescript";

const files = process.argv.slice(2);

const EXACT = {
  "bg-white": "bg-white/[0.03]",
  "bg-white/95": "bg-white/[0.04]",
  "bg-white/90": "bg-white/[0.04]",
  "bg-white/80": "bg-white/[0.04]",
  "bg-[#f5f7f5]": "bg-white/[0.02]",
  "bg-[#f3f7f4]": "bg-white/[0.02]",
  "bg-[#f4f8f5]": "bg-white/[0.02]",
  "bg-[#f9fbf9]": "bg-white/[0.02]",
  "bg-[#f5f7f5]/60": "bg-white/[0.02]",
  "bg-slate-50": "bg-white/[0.02]",
  "bg-gray-50": "bg-white/[0.02]",
  "bg-slate-100": "bg-white/[0.04]",
  "bg-slate-200": "bg-white/[0.06]",
  "bg-slate-900": "bg-night-900",
  "bg-slate-900/90": "bg-night-900/90",
  "bg-slate-900/95": "bg-night-900/95",
  "bg-slate-950": "bg-night-950",
  "bg-slate-950/90": "bg-night-950/90",
  "bg-slate-800": "bg-night-800",
  "bg-slate-800/90": "bg-night-800/90",
  "hover:bg-slate-800": "hover:bg-night-800",
  "hover:bg-slate-900": "hover:bg-night-800",
  "hover:bg-white": "hover:bg-white/[0.08]",
  "hover:bg-emerald-50": "hover:bg-brand-400/10",
  "bg-emerald-50": "bg-brand-400/10",
  "bg-emerald-50/90": "bg-brand-400/10",
  "bg-emerald-100": "bg-brand-400/10",
  "bg-emerald-100/70": "bg-brand-400/15",
  "bg-emerald-500": "bg-brand-400",
  "bg-emerald-600": "bg-brand-400",
  "bg-emerald-700": "bg-brand-400",
  "bg-emerald-800": "bg-brand-400/15",
  "bg-emerald-900": "bg-brand-400/10",
  "hover:bg-emerald-400": "hover:bg-brand-300",
  "hover:bg-emerald-500": "hover:bg-brand-300",
  "hover:bg-emerald-600": "hover:bg-brand-300",
  "hover:bg-emerald-700": "hover:bg-brand-300",
  "hover:bg-emerald-800": "hover:bg-brand-400/20",
  "hover:bg-emerald-900": "hover:bg-brand-400/20",
  "bg-red-50": "bg-red-500/10",
  "bg-teal-500": "bg-tide-500",
  "text-slate-950": "text-white",
  "text-slate-900": "text-white",
  "text-gray-900": "text-white",
  "text-slate-800": "text-white/90",
  "text-slate-700": "text-white/75",
  "text-slate-600": "text-muted",
  "text-slate-500": "text-subtle",
  "text-slate-400": "text-subtle",
  "text-slate-300": "text-white/70",
  "text-slate-200": "text-white/80",
  "text-emerald-950": "text-brand-300",
  "text-emerald-900": "text-brand-300",
  "text-emerald-800": "text-brand-300",
  "text-emerald-700": "text-brand-300",
  "text-emerald-600": "text-brand-300",
  "text-emerald-500": "text-brand-300",
  "text-emerald-400": "text-brand-300",
  "text-emerald-300": "text-brand-300",
  "text-emerald-200": "text-brand-200",
  "text-emerald-100": "text-brand-200",
  "hover:text-emerald-600": "hover:text-brand-200",
  "hover:text-emerald-700": "hover:text-brand-200",
  "hover:text-emerald-800": "hover:text-brand-200",
  "hover:text-emerald-300": "hover:text-brand-200",
  "group-hover:text-emerald-700": "group-hover:text-brand-200",
  "group-hover:text-emerald-800": "group-hover:text-brand-200",
  "text-red-700": "text-red-300",
  "text-red-600": "text-red-300",
  "border-red-200": "border-red-400/20",
  "border-4": "border",
  "border-2": "border",
  "border-b-4": "border-b",
  "border-t-4": "border-t",
  "border-b-2": "border-b",
  "border-t-2": "border-t",
  "border-r-8": "border-s-4",
  "border-l-8": "border-e-4",
  "border-r-4": "border-s-4",
  "border-l-4": "border-e-4",
  "border-emerald-100": "border-white/[0.06]",
  "border-emerald-200": "border-white/[0.06]",
  "border-emerald-200/60": "border-white/[0.06]",
  "border-emerald-300": "border-white/[0.08]",
  "border-emerald-400": "border-white/10",
  "border-emerald-500": "border-white/10",
  "border-emerald-600": "border-brand-400/40",
  "border-emerald-700": "border-brand-400/40",
  "border-emerald-800": "border-brand-400/40",
  "border-emerald-500/40": "border-white/10",
  "border-emerald-500/60": "border-white/10",
  "border-emerald-500/70": "border-white/10",
  "border-emerald-400/40": "border-white/10",
  "hover:border-emerald-400": "hover:border-brand-400/40",
  "hover:border-emerald-500": "hover:border-brand-400/40",
  "hover:border-emerald-600": "hover:border-brand-400/50",
  "border-slate-700": "border-white/10",
  "border-slate-200": "border-white/[0.06]",
  "decoration-emerald-400": "decoration-brand-400",
  "decoration-emerald-500": "decoration-brand-400",
  "font-black": "font-bold",
  "font-extrabold": "font-bold",
  "rounded-3xl": "rounded-card",
};

const DIRECTIONAL = [
  [/^text-right$/, "text-start"],
  [/^text-left$/, "text-end"],
  [/^(-?)pr-(.+)$/, "$1ps-$2"],
  [/^(-?)pl-(.+)$/, "$1pe-$2"],
  [/^(-?)mr-(.+)$/, "$1ms-$2"],
  [/^(-?)ml-(.+)$/, "$1me-$2"],
  [/^(-?)right-(?!1\/2)(.+)$/, "$1end-$2"],
  [/^(-?)left-(?!1\/2)(.+)$/, "$1start-$2"],
  [/^rounded-r-(.+)$/, "rounded-s-$1"],
  [/^rounded-l-(.+)$/, "rounded-e-$1"],
  [/^rounded-tr-(.+)$/, "rounded-ss-$1"],
  [/^rounded-tl-(.+)$/, "rounded-se-$1"],
];

function mapToken(token, ltrScope) {
  const variant = token.match(/^((?:[a-z-]+:)*)(.*)$/);
  const prefix = variant[1];
  const base = variant[2];
  const full = EXACT[token] ?? (prefix && EXACT[base] ? prefix + EXACT[base] : null);
  if (full) return full;
  if (!ltrScope) {
    for (const [re, rep] of DIRECTIONAL) if (re.test(base)) return prefix + base.replace(re, rep);
  }
  return token;
}

function mapClassString(str, ltrScope) {
  const tokens = str.split(/(\s+)/);
  let mapped = tokens.map((t) => (t.trim() ? mapToken(t, ltrScope) : t));
  const set = new Set(mapped.filter((t) => t.trim()));
  if (set.has("bg-brand-400") && set.has("text-white")) mapped = mapped.map((t) => (t === "text-white" ? "text-night-950" : t));
  return mapped.join("");
}

function hasLtrAncestor(node) {
  for (let p = node.parent; p; p = p.parent) {
    if (ts.isJsxElement(p) || ts.isJsxSelfClosingElement(p)) {
      const attrs = ts.isJsxElement(p) ? p.openingElement.attributes : p.attributes;
      for (const a of attrs.properties) {
        if (ts.isJsxAttribute(a) && a.name.getText() === "dir" && a.initializer && ts.isStringLiteral(a.initializer) && a.initializer.text === "ltr") return true;
      }
    }
  }
  return false;
}

function tagOf(attr) {
  const opening = attr.parent.parent;
  return opening.tagName?.getText?.() ?? "";
}

for (const file of files) {
  const text = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const edits = [];

  const visitClassExpr = (node, ltr, isSection) => {
    if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
      let s = mapClassString(node.text, ltr);
      if (isSection) s = s.replace(/\bbg-white\/\[0\.03\]/, "bg-night-950").replace(/\bbg-white\/\[0\.02\]/, "bg-night-900");
      if (s !== node.text) edits.push([node.getStart(sf) + 1, node.end - 1, s]);
      return;
    }
    if (ts.isTemplateExpression(node)) {
      const pieces = [node.head, ...node.templateSpans.map((sp) => sp.literal)];
      for (const piece of pieces) {
        const raw = piece.text;
        const s = mapClassString(raw, ltr);
        if (s !== raw) {
          const start = piece.getStart(sf) + (ts.isTemplateHead(piece) ? 1 : 1);
          const end = piece.end - (ts.isTemplateTail(piece) ? 1 : 2);
          edits.push([start, end, s]);
        }
      }
      node.templateSpans.forEach((sp) => visitClassExpr(sp.expression, ltr, false));
      return;
    }
    ts.forEachChild(node, (c) => visitClassExpr(c, ltr, isSection));
  };

  const visit = (node) => {
    if (ts.isJsxAttribute(node)) {
      const name = node.name.getText(sf);
      if (name === "dir" && node.initializer && ts.isStringLiteral(node.initializer) && node.initializer.text === "rtl") {
        edits.push([node.getStart(sf), node.end, ""]);
        return;
      }
      if (name === "className" && node.initializer) {
        const ltr = hasLtrAncestor(node);
        const isSection = /^(section|main)$/.test(tagOf(node)) || /min-h-screen/.test(node.initializer.getText(sf));
        visitClassExpr(node.initializer, ltr, isSection);
        return;
      }
    }
    if (ts.isJsxSelfClosingElement(node) && /^Fa(Arrow|Chevron)(Left|Right)$/.test(node.tagName.getText(sf))) {
      const cls = node.attributes.properties.find((a) => ts.isJsxAttribute(a) && a.name.getText(sf) === "className");
      if (cls && cls.initializer && ts.isStringLiteral(cls.initializer) && !cls.initializer.text.includes("-scale-x-100")) {
        edits.push([cls.initializer.end - 1, cls.initializer.end - 1, " ltr:-scale-x-100"]);
      } else if (!cls) {
        edits.push([node.tagName.end, node.tagName.end, ' className="ltr:-scale-x-100"']);
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);

  edits.sort((a, b) => b[0] - a[0]);
  let out = text;
  for (const [s, e, r] of edits) out = out.slice(0, s) + r + out.slice(e);
  out = out.replace(/ {2,}(?=\S)/g, (m, off, str) => (str[off - 1] === "\n" || off === 0 ? m : " "));
  fs.writeFileSync(file, out);
  console.log(`${file}: ${edits.length} edits`);
}
