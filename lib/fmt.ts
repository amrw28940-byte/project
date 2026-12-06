export function fmt(template: string, ...args: (string | number)[]) {
  return template.replace(/\{(\d+)\}/g, (_, i) => String(args[Number(i)] ?? ""));
}
