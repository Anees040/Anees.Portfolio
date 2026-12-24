import { Fragment } from "react";
import { parseInline, parseMarkdown } from "@/lib/ask-anees/markdown";
import styles from "./ask-anees.module.css";

function Inline({ text }: { text: string }) {
  return <>{parseInline(text).map((token, index) => {
    if (token.type === "code") return <code key={index} className={styles.inlineCode}>{token.text}</code>;
    if (token.type === "strong") return <strong key={index}>{token.text}</strong>;
    if (token.type === "em") return <em key={index}>{token.text}</em>;
    return <Fragment key={index}>{token.text}</Fragment>;
  })}</>;
}

export function AskAneesMarkdown({ text }: { text: string }) {
  const blocks = parseMarkdown(text);
  return <>{blocks.map((block, index) => {
    if (block.type === "list") {
      const items = block.items.map((item, itemIndex) => <li key={itemIndex}><Inline text={item} /></li>);
      return block.ordered
        ? <ol key={index} className={styles.markdownList}>{items}</ol>
        : <ul key={index} className={styles.markdownList}>{items}</ul>;
    }
    return <p key={index} className={styles.markdownParagraph}><Inline text={block.text} /></p>;
  })}</>;
}
