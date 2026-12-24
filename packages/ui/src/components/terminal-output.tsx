import { useState, type ReactNode } from "react";
import { Icon } from "./icon";
import { Spinner } from "./spinner";
import { CopyButton } from "./copy-button";
import { mono } from "./agent-kit";
import { corner, EDGE, FILL2, FILL3, NEGATIVE, POSITIVE } from "./tokens";

export interface TerminalOutputProps {
  command?: string;
  /** Raw output. Basic ANSI colours (30-37, 90-97), bold and reset are read. */
  output: string;
  /** Set once the command has finished. */
  exitCode?: number;
  running?: boolean;
  /** Lines shown before "Show all". */
  maxLines?: number;
  className?: string;
}

const COLORS: Record<number, string> = { 30: "#6b7280", 31: "#e5484d", 32: "#30a46c", 33: "#d9930d", 34: "#4c8dff", 35: "#b05cf0", 36: "#25b7c4", 37: "inherit", 90: "#8b8f98", 91: "#ff6369", 92: "#3dd68c", 93: "#f5c542", 94: "#7aa9ff", 95: "#cc88ff", 96: "#4fd8e6", 97: "inherit" };

function ansi(line: string): ReactNode[] {
  const out: ReactNode[] = [];
  let color: string | undefined, bold = false, last = 0, k = 0;
  const re = /\x1b\[([\d;]*)m/g; // eslint-disable-line no-control-regex
  const push = (t: string) => { if (t) out.push(<span key={k++} style={{ color, fontWeight: bold ? 700 : undefined }}>{t}</span>); };
  for (let m = re.exec(line); m; m = re.exec(line)) {
    push(line.slice(last, m.index)); last = re.lastIndex;
    for (const n of (m[1] || "0").split(";").map(Number)) { if (n === 0) { color = undefined; bold = false; } else if (n === 1) bold = true; else if (n === 22) bold = false; else if (n === 39) color = undefined; else if (COLORS[n]) color = COLORS[n]; }
  }
  push(line.slice(last));
  return out;
}

/** Streaming shell or code-run output. Reads ANSI colours, pins to the latest line while running, folds long output behind "Show all", copies in one tap, and ends on the exit code. */
export function TerminalOutput({ command, output, exitCode, running, maxLines = 12, className }: TerminalOutputProps) {
  const [all, setAll] = useState(false);
  const lines = output.replace(/\n$/, "").split("\n");
  const cut = !all && !running && lines.length > maxLines;
  const shown = cut ? lines.slice(0, maxLines) : lines;
  const plain = output.replace(/\x1b\[[\d;]*m/g, ""); // eslint-disable-line no-control-regex
  const ok = exitCode === 0;
  return (
    <div className={className} style={{ minWidth: 300, borderRadius: corner(18), background: FILL2, boxShadow: EDGE, overflow: "hidden" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, minHeight: 44, padding: "6px 8px 6px 14px", background: FILL3 }}>
        <span aria-hidden style={{ display: "grid", opacity: 0.7 }}><Icon name="computerDesktop" size={18} /></span>
        <span style={{ flex: 1, minWidth: 0, fontFamily: mono, fontSize: 13, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{command ? <><span style={{ opacity: 0.55 }}>$ </span>{command}</> : "Output"}</span>
        <CopyButton text={plain} label="Copy" />
      </div>
      <pre tabIndex={0} aria-label="Command output" aria-busy={running || undefined} style={{ margin: 0, maxHeight: all || running ? 320 : undefined, overflow: "auto", padding: "12px 14px", fontFamily: mono, fontSize: 12.5, lineHeight: 1.6, whiteSpace: "pre-wrap", wordBreak: "break-word", background: "none" }}>
        {shown.map((l, i) => <div key={i}>{ansi(l) || " "}</div>)}
      </pre>
      <div style={{ display: "flex", alignItems: "center", gap: 8, minHeight: 40, padding: "4px 14px 8px", fontSize: 12 }}>
        {running ? <><Spinner size={14} label="Running" /><span style={{ opacity: 0.7 }}>Running</span></>
          : exitCode !== undefined ? <span aria-live="polite" style={{ display: "inline-flex", alignItems: "center", gap: 6, fontWeight: 600, color: ok ? POSITIVE : NEGATIVE }}><Icon name={ok ? "check" : "xMark"} size={14} strokeWidth={2.6} />{ok ? "Exited 0" : `Exited with code ${exitCode}`}</span> : null}
        {lines.length > maxLines && !running && (
          <button type="button" onClick={() => setAll((a) => !a)} style={{ marginLeft: "auto", minHeight: 28, padding: "0 10px", border: 0, borderRadius: corner(10), background: FILL3, color: "inherit", font: "inherit", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>{all ? "Show less" : `Show all ${lines.length} lines`}</button>
        )}
      </div>
    </div>
  );
}
