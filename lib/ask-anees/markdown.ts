export type MarkdownBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; ordered: boolean; items: string[] };

export type InlineToken = { type: "text" | "code" | "strong" | "em"; text: string };

// Models sometimes escape Markdown punctuation even when asked not to. Remove
// those escapes before parsing while keeping all text as plain React text.
export function normalizeMarkdown(text: string): string {
  return text.replace(/\\(?=[\\`*_{}\[\]()#+\-.!>~|])/g, "");
}

export function parseMarkdown(text: string): MarkdownBlock[] {
  const lines = normalizeMarkdown(text).split(/\r?\n/);
  const blocks: MarkdownBlock[] = [];
  let paragraph: string[] = [];
  let list: { ordered: boolean; items: string[] } | undefined;

  const flushParagraph = () => {
    if (!paragraph.length) return;
    blocks.push({ type: "paragraph", text: paragraph.join(" ").trim() });
    paragraph = [];
  };
  const flushList = () => {
    if (list?.items.length) blocks.push({ type: "list", ordered: list.ordered, items: list.items });
    list = undefined;
  };

  for (const rawLine of lines) {
    const line = rawLine.trimEnd();
    if (!line.trim()) { flushParagraph(); flushList(); continue; }
    if (/^\s*(?:---+|___+|\*\*\*+)\s*$/.test(line)) { flushParagraph(); flushList(); continue; }

    const unordered = line.match(/^\s*[-*+]\s+(.+)$/);
    const ordered = line.match(/^\s*\d+[.)]\s+(.+)$/);
    if (unordered || ordered) {
      flushParagraph();
      const nextOrdered = !!ordered;
      if (!list || list.ordered !== nextOrdered) { flushList(); list = { ordered: nextOrdered, items: [] }; }
      list!.items.push((unordered?.[1] ?? ordered?.[1] ?? "").trim());
      continue;
    }

    if (list && /^\s{2,}\S/.test(line)) {
      list.items[list.items.length - 1] += ` ${line.trim()}`;
      continue;
    }

    flushList();
    paragraph.push(line.trim());
  }
  flushParagraph();
  flushList();
  return blocks;
}

export function parseInline(text: string): InlineToken[] {
  const tokens: InlineToken[] = [];
  const pattern = /`([^`]+)`|\*\*([^*]+)\*\*|\*([^*\n]+)\*/g;
  let cursor = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text))) {
    if (match.index > cursor) tokens.push({ type: "text", text: text.slice(cursor, match.index) });
    if (match[1] !== undefined) tokens.push({ type: "code", text: match[1] });
    else if (match[2] !== undefined) tokens.push({ type: "strong", text: match[2] });
    else if (match[3] !== undefined) tokens.push({ type: "em", text: match[3] });
    cursor = pattern.lastIndex;
  }
  if (cursor < text.length) tokens.push({ type: "text", text: text.slice(cursor) });
  return tokens;
}
