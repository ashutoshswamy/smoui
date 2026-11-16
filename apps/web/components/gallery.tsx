"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { memo, startTransition, useCallback, useDeferredValue, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Squares2X2Icon } from "@heroicons/react/24/outline";
import { SearchInput } from "@ashutoshswamy/smoui";
import { CopyButton } from "./copy-button";
import type { SearchInputHandle } from "@ashutoshswamy/smoui";
import { DemoStage, SiteThemeSwitch } from "./theme-switch";
import { Logo } from "./logo";

export interface GalleryItem {
  slug: string;
  name: string;
  category: string;
  description: string;
  code: string;
  demo: ReactNode;
}

const btn =
  "rounded-full bg-bg px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-line/60";

const promptFor = (i: GalleryItem) =>
  `Add the smoui "${i.name}" component to my project.\n\nInstall: npm i @ashutoshswamy/smoui\n\n${i.code}\n\nMatch my project's existing styling and keep reduced-motion support.`;

const BASE = 368; // px: a card's starting width; cards whose demo needs more grow to fit it

/** One card's stage. The demo is shown at its real size. If it needs more width than the card has, the card is told how much (so it can widen itself and its row); a taller demo just makes the card taller. Only when the card cannot widen any further (a phone screen) is the demo shrunk, so it is still seen whole with no scrolling. */
function LiveStage({ children, category, onNeed }: { children: ReactNode; category: string; onNeed: (px: number) => void }) {
  const inner = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(1);
  useLayoutEffect(() => {
    const el = inner.current;
    if (!el) return;
    const measure = () => {
      if (el.scrollWidth > el.clientWidth + 1) onNeed(el.scrollWidth + 64);
      setK(Math.max(0.35, Math.min(1, el.clientWidth / Math.max(1, el.scrollWidth))));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    Array.from(el.children).forEach((c) => ro.observe(c));
    document.fonts?.ready.then(measure);
    const late = setTimeout(measure, 900); // demos that animate in settle after first paint
    return () => { ro.disconnect(); clearTimeout(late); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <DemoStage className="flex min-h-[calc(17rem_+_var(--extra,0px))] items-center justify-center px-8 pb-[calc(2rem_+_var(--extra,0px)/2)] pt-[calc(3.5rem_+_var(--extra,0px)/2)]">
      <div ref={inner} className="flex w-full" style={{ justifyContent: "safe center", alignItems: "center", transform: k < 1 ? `scale(${k})` : undefined, transformOrigin: "left center", height: "fit-content" }}>{children}</div>
      <span className="pointer-events-none absolute left-4 top-4 z-10 rounded-full bg-bg px-3 py-1 text-xs text-mute">{category}</span>
    </DemoStage>
  );
}

/**
 * The gallery holds hundreds of demos, and most of them run their own animations. Mounting all of them at once is what made scrolling heavy,
 * so a demo is only alive while its card is within about half a screen of the viewport. Beyond that the card keeps its last height as an empty stage,
 * which keeps the layout steady, and the demo is torn down so nothing runs for it.
 */
function Stage({ children, category, onNeed }: { children: ReactNode; category: string; onNeed: (px: number) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  const height = useRef(0);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => startTransition(() => setLive(e.isIntersecting)), { rootMargin: "500px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const el = box.current;
    if (!el || !live) return;
    const ro = new ResizeObserver(() => { height.current = el.offsetHeight; });
    height.current = el.offsetHeight;
    ro.observe(el);
    return () => ro.disconnect();
  }, [live]);
  return (
    <div ref={box} style={{ minHeight: live ? undefined : height.current || undefined }}>
      {live ? <LiveStage category={category} onNeed={onNeed}>{children}</LiveStage> : (
        <div aria-hidden className="relative min-h-[calc(17rem_+_var(--extra,0px))] bg-surface" style={{ height: height.current || undefined }}>
          <span className="pointer-events-none absolute left-4 top-4 z-10 rounded-full bg-bg px-3 py-1 text-xs text-mute">{category}</span>
        </div>
      )}
    </div>
  );
}

/** One component card. It fills whatever width the grid gives it. */
const Card = memo(function Card({ i, onNeed }: { i: GalleryItem; onNeed: (slug: string, px: number) => void }) {
  const need = useCallback((px: number) => onNeed(i.slug, px), [onNeed, i.slug]);
  return (
    <article className="flex w-full min-w-0 flex-col overflow-hidden rounded-[30px] bg-surface">
      <Stage category={i.category} onNeed={need}>{i.demo}</Stage>
      <div className="flex items-center justify-between gap-3 px-5 pt-4">
        <Link href={`/components/${i.slug}`} className="min-w-0">
          <span className="block truncate font-display text-xl font-semibold">{i.name}</span>
        </Link>
      </div>
      <div className="flex flex-wrap gap-2 px-5 pb-5 pt-2">
        <CopyButton text={promptFor(i)} label="Copy prompt" />
        <CopyButton text={i.code} label="Copy code" />
        <Link href={`/components/${i.slug}`} className={`${btn} ml-auto`}>
          Docs
        </Link>
      </div>
    </article>
  );
});

const GAP = 20;

/** Reports its natural height (without any stretch), and slides to the place the grid gives it. `extra` is stretch added to the demo area, so a card can be made exactly tall enough to close a gap. Hidden until measured, and the first placement is instant so nothing flies in from the corner. */
const Slot = memo(function Slot({ item, x, y, w, extra, onHeight, onNeed, render }: { item: GalleryItem; x: number; y: number; w: number; extra: number; onHeight: (slug: string, h: number) => void; onNeed: (slug: string, px: number) => void; render: (i: GalleryItem, onNeed: (slug: string, px: number) => void) => ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const applied = useRef(extra);
  const [seen, setSeen] = useState(false);
  const [h, setH] = useState(0);
  useLayoutEffect(() => { applied.current = extra; }); // the DOM already carries this stretch when the observer next fires
  const [near, setNear] = useState(true);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const m = () => { const v = Math.max(0, el.offsetHeight - applied.current); setH(v); onHeight(item.slug, v); };
    m();
    // A card that is animating its own height (an accordion opening, a feed growing) reports on every frame. Re-laying out the whole grid that often
    // is what made these demos stutter, so reports are limited to about eight a second, with the last one always delivered.
    let last = performance.now(), timer: ReturnType<typeof setTimeout> | undefined;
    const tick = () => {
      const wait = 120 - (performance.now() - last);
      if (wait <= 0) { last = performance.now(); m(); }
      else if (!timer) timer = setTimeout(() => { timer = undefined; last = performance.now(); m(); }, wait);
    };
    const ro = new ResizeObserver(tick);
    ro.observe(el);
    // Cards far from the screen are moved without a spring: nobody sees them travel, and springing dozens of them at once costs real frames.
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: "700px 0px" });
    io.observe(el);
    return () => { ro.disconnect(); io.disconnect(); clearTimeout(timer); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (h && !seen) { const r = requestAnimationFrame(() => setSeen(true)); return () => cancelAnimationFrame(r); } }, [h, seen]);
  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={{ x, y, opacity: h && seen ? 1 : 0 }}
      exit={{ opacity: 0, transition: { duration: 0.12 } }}
      transition={seen && near ? { x: { type: "spring", stiffness: 380, damping: 36 }, y: { type: "spring", stiffness: 380, damping: 36 }, opacity: { duration: 0.2 } } : { duration: 0 }}
      style={{ position: "absolute", left: 0, top: 0, width: w, ["--extra" as string]: `${extra}px` }}
    >
      {render(item, onNeed)}
    </motion.div>
  );
});

/** Masonry with no holes. Cards are placed in the lowest run of equal-height columns, taking the first waiting card that fits that run, so nothing is ever placed over a dip. If nothing fits a run, the cards under it are stretched up to the next level, and at the end every column is stretched to the same bottom. A card takes as many columns as its demo needs. */
function MasonryGrid({ items, render }: { items: GalleryItem[]; render: (i: GalleryItem, onNeed: (slug: string, px: number) => void) => ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [W, setW] = useState(0);
  const [needs, setNeeds] = useState<Record<string, number>>({});
  const [heights, setHeights] = useState<Record<string, number>>({});
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const m = () => setW(el.clientWidth);
    m();
    const ro = new ResizeObserver(m);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const setNeed = useCallback((slug: string, px: number) => setNeeds((m) => ((m[slug] ?? 0) >= px ? m : { ...m, [slug]: px })), []);
  const setHeight = useCallback((slug: string, h: number) => setHeights((m) => (m[slug] === h ? m : { ...m, [slug]: h })), []);
  const n = Math.max(1, Math.floor((W + GAP) / (BASE + GAP)));
  const colW = (W - GAP * (n - 1)) / n;
  const span = (i: GalleryItem) => Math.min(n, Math.max(1, Math.ceil(((needs[i.slug] ?? 0) + GAP) / (colW + GAP))));
  const colH: number[] = Array(n).fill(0);
  const bottom: (string | null)[] = Array(n).fill(null); // which card ends each column
  const extra: Record<string, number> = {};
  const at: Record<string, { x: number; y: number; w: number }> = {};
  const queue = [...items];
  const EPS = 0.5;
  const raise = (from: number, len: number, to: number) => {
    const seen = new Set<string>();
    for (let c = from; c < from + len; c++) {
      const s = bottom[c];
      if (s && !seen.has(s)) { seen.add(s); extra[s] = (extra[s] ?? 0) + (to - colH[c]); }
      colH[c] = to;
    }
  };
  let guard = items.length * (n + 2) + 10;
  while (queue.length && guard-- > 0) {
    const low = Math.min(...colH);
    const c0 = colH.findIndex((h) => h <= low + EPS);
    let run = 1;
    while (c0 + run < n && colH[c0 + run] <= low + EPS) run++;
    const k = queue.findIndex((i) => span(i) <= run);
    if (k >= 0) {
      const i = queue.splice(k, 1)[0], sp = span(i), h = heights[i.slug] ?? 0;
      at[i.slug] = { x: c0 * (colW + GAP), y: low, w: sp * colW + (sp - 1) * GAP };
      for (let c = c0; c < c0 + sp; c++) { colH[c] = low + h + GAP; bottom[c] = i.slug; }
    } else {
      const up = Math.min(...colH.filter((h) => h > low + EPS)); // nothing fits this run: lift it to the next level
      raise(c0, run, Number.isFinite(up) ? up : low + 1);
    }
  }
  const top = Math.max(0, ...colH);
  for (let c = 0; c < n; ) { // close the bottom edge: every column ends on the same line
    if (colH[c] >= top - EPS) { c++; continue; }
    let len = 1;
    while (c + len < n && Math.abs(colH[c + len] - colH[c]) <= EPS && bottom[c + len] === bottom[c]) len++;
    raise(c, len, top);
    c += len;
  }
  const total = Math.max(0, top - GAP);

  return (
    <div ref={ref} style={{ position: "relative", height: W ? total : 0 }}>
      {W > 0 && (
        <AnimatePresence>
          {items.map((i) => at[i.slug] && (
            <Slot key={i.slug} item={i} {...at[i.slug]} extra={extra[i.slug] ?? 0} onHeight={setHeight} onNeed={setNeed} render={render} />
          ))}
        </AnimatePresence>
      )}
    </div>
  );
}

export function Gallery({ items }: { items: GalleryItem[] }) {
  const [cat, setCat] = useState("All");
  const pick = (c: string) => { setCat(c); window.scrollTo({ top: 0, behavior: "smooth" }); }; // choosing a category starts you at the top of its list
  const [q, setQ] = useState("");
  const search = useRef<SearchInputHandle>(null);
  const strip = useRef<HTMLDivElement>(null);
  // on small screens the chosen chip scrolls itself into view
  useEffect(() => {
    strip.current?.querySelector<HTMLElement>("[aria-selected=true]")?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [cat]);

  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get("c"); // deep link from the landing page, /components?c=Auth
    if (c) setCat(c);
    const key = (e: KeyboardEvent) => {
      if (e.key === "/" && document.activeElement?.tagName !== "INPUT") {
        e.preventDefault();
        search.current?.focus();
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);

  const cats = useMemo(() => {
    const names = [...new Set(items.map((i) => i.category))].sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base" }));
    return ["All", ...names];
  }, [items]);

  const count = (c: string) =>
    c === "All" ? items.length : items.filter((i) => i.category === c).length;

  // The box updates at once; the list follows at low priority, so typing is never held up by re-laying 200 cards.
  const dq = useDeferredValue(q);
  const haystack = useMemo(() => new Map(items.map((i) => [i.slug, `${i.name} ${i.description} ${i.category}`.toLowerCase()])), [items]);
  const shown = useMemo(() => {
    const t = dq.trim().toLowerCase();
    return items.filter((i) => {
      if (cat !== "All" && i.category !== cat) return false;
      return !t || haystack.get(i.slug)!.includes(t);
    });
  }, [items, cat, dq, haystack]);
  const render = useCallback((i: GalleryItem, onNeed: (slug: string, px: number) => void) => <Card i={i} onNeed={onNeed} />, []);

  return (
    <MotionConfig reducedMotion="user">
      {/* One sticky bar: brand, search in the middle, theme at the end, then the category strip */}
      <div className="sticky top-0 z-30 bg-bg/85 backdrop-blur-md">
        <div className="mx-auto grid max-w-[1400px] grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-3 px-4 pt-3 md:px-8">
          <Link href="/" className="col-start-1 row-start-1 text-xl" aria-label="smoui home"><Logo size={26} /></Link>
          <div className="order-last col-span-3 sm:order-none sm:col-span-1 sm:mx-auto sm:w-full sm:max-w-xl">
            <SearchInput
              ref={search}
              collapsible={false}
              width="100%"
              shortcut="/"
              label="Search components"
              placeholder={`Search ${items.length} components`}
              onChange={setQ}
            />
          </div>
          <div className="col-start-3 row-start-1 justify-self-end"><SiteThemeSwitch /></div>
        </div>
        <div className="mx-auto max-w-[1400px] px-4 pb-3 pt-3 md:px-8 lg:hidden">
          <div ref={strip} className="-mx-1 flex gap-2 overflow-x-auto px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" style={{ maskImage: "linear-gradient(to right, #000 calc(100% - 48px), transparent)", WebkitMaskImage: "linear-gradient(to right, #000 calc(100% - 48px), transparent)" }} role="tablist" aria-label="Filter by category">
            {cats.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={cat === c}
                onClick={() => pick(c)}
                className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-1.5 text-sm transition-colors ${
                  cat === c ? "bg-ink font-medium text-bg" : "bg-surface text-mute hover:text-ink"
                }`}
              >
                {c}
                <span className="font-mono text-xs tabular-nums opacity-60">{count(c)}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="hidden h-3 lg:block" />
      </div>

      <div className="mx-auto grid max-w-[1400px] gap-x-10 px-4 md:px-8 lg:grid-cols-[13.5rem_minmax(0,1fr)]">
      {/* The menu: a rail that stays beside the grid. One pill glides between categories. */}
      <aside className="hidden lg:block">
        <nav aria-label="Categories" className="sticky top-20 max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain pb-6 pt-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <ul className="grid gap-0.5">
            {cats.map((c) => (
              <li key={c}>
                <button
                  type="button"
                  aria-current={cat === c ? "true" : undefined}
                  onClick={() => pick(c)}
                  className={`relative flex w-full items-center justify-between gap-3 rounded-2xl px-4 py-1.5 text-left text-[15px] outline-none transition-colors ${cat === c ? "font-semibold text-accent" : "text-mute hover:text-ink"}`}
                >
                  {cat === c && <motion.span layoutId="cat-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 rounded-2xl bg-accent/12" />}
                  <span className="relative flex items-center gap-2.5">{c === "All" && <Squares2X2Icon width={17} height={17} aria-hidden />}{c}</span>
                  <span className="relative font-mono text-xs tabular-nums opacity-70">{count(c)}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <main className="min-w-0 pb-24">
        <header className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 pb-8 pt-12 md:pt-16">
          <div className="min-w-0">
            <h1 className="font-display text-5xl font-semibold leading-none tracking-tighter md:text-7xl">{cat === "All" ? "Components" : cat}</h1>
            <p className="mt-4 max-w-[52ch] text-lg text-mute">
              {cat === "All"
                ? "Animated React components, running live. Copy the code or a ready-made prompt and drop it into your project."
                : `${count(cat)} live components for ${cat.toLowerCase()}. Copy the code or a ready-made prompt.`}
            </p>
          </div>
          <p className="text-sm text-mute"><span className="font-mono tabular-nums text-ink">{shown.length}</span> of {items.length}{dq.trim() && <> matching &ldquo;{dq.trim()}&rdquo;</>}</p>
        </header>

        <MasonryGrid items={shown} render={render} />

        {shown.length === 0 && (
          <p className="rounded-[28px] bg-surface p-10 text-center text-mute">
            No components match &ldquo;{dq}&rdquo;.
          </p>
        )}
      </main>
      </div>
    </MotionConfig>
  );
}
