"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import CodeMirror, { type Statistics } from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { autocompletion, completeFromList, type Completion } from "@codemirror/autocomplete";
import { indentWithTab } from "@codemirror/commands";
import { EditorView, keymap } from "@codemirror/view";
import { githubDark, githubLight } from "@uiw/codemirror-theme-github";
import * as smoui from "@ashutoshswamy/smoui";

export interface EditorStatus { line: number; col: number; lines: number }

const chrome = EditorView.theme({
  "&": { height: "100%", backgroundColor: "transparent !important", fontSize: "14px" },
  "&.cm-focused": { outline: "none" },
  ".cm-scroller": { fontFamily: "var(--font-mono)", wordSpacing: ".3em", lineHeight: "1.7", overflow: "auto" },
  ".cm-content": { padding: "8px 0 24px" },
  ".cm-gutters": { backgroundColor: "transparent !important", border: "none", color: "color-mix(in srgb, var(--mute) 60%, transparent)" },
  ".cm-lineNumbers .cm-gutterElement": { padding: "0 12px 0 20px", minWidth: "2.5rem" },
  ".cm-activeLine, .cm-activeLineGutter": { backgroundColor: "color-mix(in srgb, var(--ink) 5%, transparent) !important" },
  ".cm-tooltip": { border: "none", borderRadius: "14px", overflow: "hidden", backgroundColor: "var(--surface)", boxShadow: "0 8px 30px rgb(0 0 0 / 0.18)" },
  ".cm-tooltip-autocomplete ul li": { padding: "4px 10px" },
  ".cm-tooltip-autocomplete ul li[aria-selected]": { backgroundColor: "var(--accent) !important", color: "var(--on-accent) !important" },
});

/** Names the editor offers while you type: every smoui export, split into components and everything else. */
const options: Completion[] = Object.keys(smoui).map((label) => ({ label, type: /^[A-Z]/.test(label) ? "class" : "function", boost: /^[A-Z]/.test(label) ? 1 : 0 }));

/** Follows the site's light/dark switch, which writes data-theme on <html>. */
function useSiteTheme() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const read = () => setDark(document.documentElement.dataset.theme === "dark");
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => mo.disconnect();
  }, []);
  return dark;
}

/** A real code editor (CodeMirror 6): line numbers, TSX highlighting, bracket and tag closing, auto-indent, undo and redo, find and replace, and completion for every smoui export. Tab indents; press Escape, then Tab, to leave the editor with the keyboard. */
export function CodeEditor({ value, onChange, onStatus, label }: { value: string; onChange: (v: string) => void; onStatus?: (s: EditorStatus) => void; label: string }) {
  const dark = useSiteTheme();
  // react-codemirror re-runs its statistics effect whenever this prop changes identity, so it has to be stable
  const status = useRef(onStatus);
  status.current = onStatus;
  const stats = useCallback((s: Statistics) => status.current?.({ line: s.line.number, col: s.selectionAsSingle.head - s.line.from + 1, lines: s.lineCount }), []);
  const extensions = useMemo(
    () => [
      javascript({ jsx: true, typescript: true }),
      autocompletion({ override: [(ctx) => { const w = ctx.matchBefore(/[\w$]+/); return w || ctx.explicit ? completeFromList(options)(ctx) : null; }] }),
      keymap.of([indentWithTab]),
      chrome,
      EditorView.contentAttributes.of({ "aria-label": label }),
    ],
    [label],
  );
  return (
    <CodeMirror
      value={value}
      height="100%"
      theme={dark ? githubDark : githubLight}
      extensions={extensions}
      onChange={onChange}
      onStatistics={stats}
      basicSetup={{ lineNumbers: true, foldGutter: true, highlightActiveLine: true, highlightActiveLineGutter: true, bracketMatching: true, closeBrackets: true, autocompletion: false, indentOnInput: true, history: true, searchKeymap: true, tabSize: 2 }}
      className="min-h-0 flex-1 overflow-hidden"
      style={{ height: "100%" }}
    />
  );
}
