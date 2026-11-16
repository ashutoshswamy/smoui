"use client";
import { CopyButton as Copy } from "@ashutoshswamy/smoui";

/** The one copy button for the whole site: same size, fill and animation everywhere. */
export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  return <Copy text={text} label={label} copiedLabel="Copied" className="rounded-full bg-bg px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-line/60" />;
}
