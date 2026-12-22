export type Part = { text: string; kind?: string };

const rules: { kind: string; pattern: string }[] = [
  { kind: "AWS key", pattern: "\\b(?:AKIA|ASIA)[0-9A-Z]{16}\\b" },
  { kind: "password", pattern: "(?<=\\b[a-z][a-z0-9+]*:\\/\\/[^\\s:/@]+:)[^\\s@/]+(?=@)" },
  { kind: "GitHub token", pattern: "\\bgh[pousr]_[A-Za-z0-9]{20,}\\b" },
  { kind: "API key", pattern: "\\bsk-[A-Za-z0-9_-]{16,}\\b" },
  { kind: "JWT", pattern: "\\beyJ[A-Za-z0-9_-]+\\.[A-Za-z0-9_-]+\\.[A-Za-z0-9_-]+" },
  { kind: "email", pattern: "\\b[\\w.+-]+@[\\w-]+(?:\\.[\\w-]+)+\\b" },
];

const all = new RegExp(rules.map((r, i) => `(?<r${i}>${r.pattern})`).join("|"), "g");

/** Splits text into plain parts and secrets, so the page can show what was removed. */
export function redact(input: string): Part[] {
  const parts: Part[] = [];
  let last = 0;
  for (const match of input.matchAll(all)) {
    const index = rules.findIndex((_, i) => match.groups?.[`r${i}`] !== undefined);
    if (match.index > last) parts.push({ text: input.slice(last, match.index) });
    parts.push({ text: match[0], kind: rules[index]?.kind ?? "secret" });
    last = match.index + match[0].length;
  }
  if (last < input.length) parts.push({ text: input.slice(last) });
  return parts;
}
