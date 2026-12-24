import type { RefObject } from "react";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Portal } from "./overlay";
import { corner, INVERSE, ON_INVERSE, SPRING } from "./tokens";

export type RichTextFormat = "bold" | "italic" | "underline";

export interface RichTextToolbarProps {
  editorRef: RefObject<HTMLElement | null>;
  onFormat?: (format: RichTextFormat) => void;
  className?: string;
}

const FORMATS = [
  { f: "bold", glyph: "B", style: { fontWeight: 800 } },
  { f: "italic", glyph: "I", style: { fontStyle: "italic", fontFamily: "Georgia, serif", fontWeight: 600 } },
  { f: "underline", glyph: "U", style: { textDecoration: "underline", textUnderlineOffset: 3, fontWeight: 600 } },
] as const;

/**
 * Format actions that appear over a selection. The bar springs up from the middle of what you selected, a small nub points at it,
 * and each button shows whether that format is already on. It flips below the text when there is no room above.
 */
export function RichTextToolbar({ editorRef, onFormat, className }: RichTextToolbarProps) {
  const [at, setAt] = useState<{ x: number; y: number; below: boolean } | null>(null);
  const [on, setOn] = useState<Record<string, boolean>>({});
  const reduce = useReducedMotion();
  useEffect(() => {
    const locate = () => {
      const selection = document.getSelection();
      const editor = editorRef.current;
      if (!selection || selection.isCollapsed || !editor || !selection.anchorNode || !selection.focusNode || !editor.contains(selection.anchorNode) || !editor.contains(selection.focusNode)) { setAt(null); return; }
      const rect = selection.getRangeAt(0).getBoundingClientRect();
      const below = rect.top < 64;
      setAt({ x: Math.max(80, Math.min(window.innerWidth - 80, rect.left + rect.width / 2)), y: below ? rect.bottom + 12 : rect.top - 12, below });
      setOn({ bold: document.queryCommandState("bold"), italic: document.queryCommandState("italic"), underline: document.queryCommandState("underline") });
    };
    document.addEventListener("selectionchange", locate);
    window.addEventListener("resize", locate);
    return () => { document.removeEventListener("selectionchange", locate); window.removeEventListener("resize", locate); };
  }, [editorRef]);
  if (!at) return null;
  const apply = (format: RichTextFormat) => {
    if (onFormat) onFormat(format);
    else document.execCommand(format); // browser undo comes with execCommand; swap for your editor's own commands when it has them
    setOn((o) => ({ ...o, [format]: document.queryCommandState(format) }));
  };
  return (
    <Portal anchor={editorRef}>
      <div style={{ position: "absolute", left: at.x, top: at.y, transform: `translate(-50%, ${at.below ? "0" : "-100%"})`, pointerEvents: "none" }}>
        <motion.div role="toolbar" aria-label="Text formatting" className={className} initial={reduce ? false : { opacity: 0, y: at.below ? -6 : 6, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={reduce ? { duration: 0 } : SPRING.pop}
          style={{ position: "relative", display: "flex", gap: 2, padding: 4, borderRadius: corner(16), background: INVERSE, color: ON_INVERSE, pointerEvents: "auto", transformOrigin: at.below ? "50% 0" : "50% 100%" }}>
          {FORMATS.map(({ f, glyph, style }) => (
            <motion.button key={f} type="button" aria-label={f} aria-pressed={!!on[f]} onPointerDown={(e) => e.preventDefault()} onClick={() => apply(f)} whileTap={reduce ? undefined : { scale: 0.88 }} transition={SPRING.pop}
              style={{ width: 40, height: 36, border: 0, borderRadius: corner(12), background: on[f] ? "rgba(255,255,255,.22)" : "transparent", color: "inherit", fontSize: 16, cursor: "pointer", transition: "background .15s", ...style }}>{glyph}</motion.button>
          ))}
          <span aria-hidden style={{ position: "absolute", left: "50%", [at.below ? "top" : "bottom"]: -4, width: 10, height: 10, marginLeft: -5, background: INVERSE, transform: "rotate(45deg)", borderRadius: 2, zIndex: -1 }} />
        </motion.div>
      </div>
    </Portal>
  );
}
