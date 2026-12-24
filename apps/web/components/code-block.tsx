import { CopyButton } from "./copy-button";
import { highlight, type Lang } from "../lib/highlight";

export interface CodeBlockProps {
  code: string;
  /** Shown in the header and picks the highlighting. Default "tsx". */
  lang?: Lang;
  /** Line numbers. Default: on when there are more than 3 lines. */
  lines?: boolean;
  className?: string;
}

/** A code snippet: language label and Copy in a header, Shiki syntax colours that follow the site theme, optional line numbers, and horizontal scroll for long lines. Server component: highlighting happens at build time and ships as plain HTML. */
export async function CodeBlock({ code, lang = "tsx", lines, className = "" }: CodeBlockProps) {
  const text = code.replace(/\n+$/, "");
  const numbers = lines ?? text.split("\n").length > 3;
  const html = await highlight(text, lang);
  return (
    <figure className={`min-w-0 overflow-hidden rounded-xl bg-surface ${className}`}>
      <figcaption className="flex items-center justify-between gap-3 py-2 pl-5 pr-2 text-sm text-mute">
        <span>{lang === "bash" ? "Terminal" : lang.toUpperCase()}</span>
        <CopyButton text={code} />
      </figcaption>
      <div className={`code-block ${numbers ? "numbered" : ""}`} dangerouslySetInnerHTML={{ __html: html }} />
    </figure>
  );
}
