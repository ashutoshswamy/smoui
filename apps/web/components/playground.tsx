"use client";

import * as React from "react";
import { Component, useDeferredValue, useEffect, useMemo, useState, type ReactNode } from "react";
import * as M from "motion/react";
import * as smoui from "@ashutoshswamy/smoui";
import Link from "next/link";
import { ArrowLeftIcon, ArrowUturnLeftIcon } from "@heroicons/react/24/outline";
import { CopyButton } from "./copy-button";
import { Logo } from "./logo";
import { CodeEditor, type EditorStatus } from "./code-editor";
import { DemoStage, SiteThemeSwitch } from "./theme-switch";

type Scope = Record<string, unknown>;
const IMPORT = /^\s*import[\s\S]*?from\s*["'][^"']+["'];?[ \t]*$/gm;
const noop = () => {};
const ph: Record<string, React.ComponentType> = {};
/** Stand-in for components a snippet mentions but does not define (<Card />, <Editor />). */
const placeholder = (name: string): React.ComponentType => (ph[name] ??= function Placeholder() {
  return <div className="grid h-full min-h-16 min-w-24 place-items-center rounded-xl bg-bg p-4 text-sm text-mute">{name}</div>;
});

/** Usage snippets are a few statements plus one JSX expression. Strip imports, return the JSX, compile, run against the smoui scope. */
function build(src: string, transform: (code: string, o: object) => { code: string }, extra: Scope) {
  const body = src.replace(IMPORT, "").trim();
  const lines = body.split("\n");
  const at = lines.findIndex((l) => /^\s*</.test(l));
  const head = at > 0 ? lines.slice(0, at).join("\n") : "";
  // drop `// comment` lines and trailing ` // comment`, and wrap in a fragment so several roots work
  const jsx = (at < 0 ? body : lines.slice(at).join("\n")).split("\n").map((l) => l.replace(/(^|\s)\/\/\s.*$/, "")).join("\n");
  const out = transform(`const __App = function () {\n${head}\nreturn (\n<>\n${jsx}\n</>\n);\n};`, { transforms: ["jsx", "typescript"], jsxRuntime: "classic" }).code;
  const base: Scope = { ...React, ...M, ...smoui, ...extra, React };
  // ponytail: unknown identifiers (setVolume, step...) resolve to a no-op / undefined so doc snippets run as written
  const scope = new Proxy(base, {
    has: (t, k) => typeof k === "string" && (k in t || !(k in globalThis)),
    get: (t, k) => {
      if (k === Symbol.unscopables) return undefined;
      if (k in t) return t[k as string];
      const n = String(k);
      return /^set[A-Z]/.test(n) ? noop : /^[A-Z]/.test(n) ? placeholder(n) : undefined;
    },
  });
  return new Function("__s", `with (__s) { ${out}\nreturn __App; }`)(scope) as React.ComponentType;
}

class Boundary extends Component<{ children: ReactNode }, { err: string | null }> {
  state = { err: null as string | null };
  static getDerivedStateFromError(e: Error) { return { err: e.message }; }
  render() { return this.state.err ? <Err text={this.state.err} /> : this.props.children; }
}
const Err = ({ text }: { text: string }) => (
  <pre role="alert" className="max-w-full whitespace-pre-wrap break-words rounded-xl bg-bg p-4 text-left text-sm text-[#e5484d]">{text}</pre>
);

/** Full-screen workbench: code on the left, live component on the right. Everything runs in the browser; nothing is saved or shared. */
export function Playground({ slug, name, code }: { slug: string; name: string; code: string }) {
  const [src, setSrc] = useState(code);
  const live = useDeferredValue(src);
  const [pos, setPos] = useState<EditorStatus>({ line: 1, col: 1, lines: code.split("\n").length });
  const [tools, setTools] = useState<{ transform: (c: string, o: object) => { code: string }; icons: Scope } | null>(null);

  useEffect(() => {
    let alive = true;
    Promise.all([import("sucrase"), /Icon\b/.test(code) ? import("@heroicons/react/24/outline") : Promise.resolve({})]).then(([s, icons]) => {
      if (alive) setTools({ transform: s.transform as never, icons: icons as Scope });
    });
    return () => { alive = false; };
  }, [code]);

  const built = useMemo(() => {
    if (!tools) return null;
    try { return { C: build(live, tools.transform, tools.icons), err: null }; }
    catch (e) { return { C: null, err: e instanceof Error ? e.message : String(e) }; }
  }, [live, tools]);

  const pill = "inline-flex items-center gap-1.5 rounded-full bg-surface px-3.5 py-2 text-sm text-ink transition-colors hover:bg-line/60 disabled:opacity-40 disabled:hover:bg-surface";

  return (
    <div className="flex h-dvh flex-col gap-3 p-3 md:p-4">
      <header className="flex items-center justify-between gap-3 px-1">
        <div className="flex min-w-0 items-center gap-4">
          <Link href="/" aria-label="smoui home" className="shrink-0 text-lg"><Logo size={24} wordmark={false} /></Link>
          <Link href={`/components/${slug}`} className="inline-flex shrink-0 items-center gap-1.5 text-sm text-mute hover:text-ink"><ArrowLeftIcon width={16} height={16} />Docs</Link>
          <h1 className="truncate font-display text-lg font-semibold">{name} <span className="font-normal text-mute">playground</span></h1>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button type="button" onClick={() => setSrc(code)} disabled={src === code} className={pill}><ArrowUturnLeftIcon width={14} height={14} />Reset</button>
          <CopyButton text={src} />
          <SiteThemeSwitch />
        </div>
      </header>

      <div className="grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)_minmax(0,1fr)] gap-3 lg:grid-cols-2 lg:grid-rows-1">
        <section aria-label="Code editor" className="flex min-h-0 flex-col overflow-hidden rounded-[28px] bg-surface">
          <div className="flex items-center justify-between gap-3 px-5 pb-1 pt-4 text-sm">
            <span className="inline-flex items-center gap-2 rounded-lg bg-bg px-3 py-1.5 font-medium">{name}.tsx</span>
            <span className="text-mute max-sm:hidden">Edit the code. The preview updates as you type.</span>
          </div>
          <CodeEditor value={src} onChange={setSrc} onStatus={(n) => setPos((o) => (o.line === n.line && o.col === n.col && o.lines === n.lines ? o : n))} label={`${name} code`} />
          <div className="flex items-center justify-between gap-3 px-5 py-2.5 text-xs text-mute" aria-live="polite">
            <span className={built?.err ? "text-[#e5484d]" : ""}>{built?.err ? "Cannot compile" : "TSX"}</span>
            <span className="tabular-nums">Ln {pos.line}, Col {pos.col}<span className="max-sm:hidden"> &middot; {pos.lines} lines</span></span>
          </div>
        </section>
        <section aria-label="Live preview" className="order-first min-h-0 overflow-hidden rounded-[28px] lg:order-none">
          <DemoStage className="flex h-full items-center justify-center overflow-auto p-6 md:p-10">
            {built?.err ? <Err text={built.err} /> : built?.C ? <Boundary key={live}><built.C /></Boundary> : <span className="text-sm text-mute">Loading playground</span>}
          </DemoStage>
        </section>
      </div>
    </div>
  );
}
