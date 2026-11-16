"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { ArrowRightIcon } from "@heroicons/react/24/outline";

export interface Step {
  question: string;
  answer: string;
  slug: string;
  name: string;
  demo: ReactNode;
}

const EASE = [0.16, 1, 0.3, 1] as const;
const STARS = "radial-gradient(1.5px 1.5px at 20px 30px, currentColor 50%, transparent 52%), radial-gradient(1px 1px at 90px 120px, currentColor 50%, transparent 52%), radial-gradient(1.5px 1.5px at 150px 60px, currentColor 50%, transparent 52%), radial-gradient(1px 1px at 60px 170px, currentColor 50%, transparent 52%)";

function Words({ text }: { text: string }) {
  return (
    <h3 aria-label={text} className="font-display text-5xl font-semibold leading-[0.95] tracking-tighter md:text-6xl lg:text-[5.5rem]">
      {text.split(" ").map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.14em] align-bottom">
          <motion.span className="inline-block" initial={{ y: "115%", rotate: 6 }} animate={{ y: 0, rotate: 0 }} transition={{ duration: 0.8, ease: EASE, delay: i * 0.07 }}>{w}&nbsp;</motion.span>
        </span>
      ))}
    </h3>
  );
}

/** A step on the orbit ring. It counter-rotates so its number always reads upright. */
function Node({ i, n, ring, on, label, onPick }: { i: number; n: number; ring: MotionValue<number>; on: boolean; label: string; onPick: () => void }) {
  const base = (360 / n) * i;
  const upright = useTransform(ring, (r) => -(base + r));
  return (
    <div className="absolute left-1/2 top-1/2 size-0" style={{ transform: `rotate(${base}deg) translateY(calc(var(--ring) / -2))` }}>
      <motion.button
        type="button"
        role="tab"
        aria-selected={on}
        aria-label={label}
        onClick={onPick}
        style={{ rotate: upright }}
        animate={{ scale: on ? 1.25 : 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 22 }}
        className={`-ml-6 -mt-6 grid size-12 place-items-center rounded-full font-mono text-sm tabular-nums transition-colors ${on ? "bg-accent text-on-accent" : "bg-surface text-mute hover:text-ink"}`}
      >
        0{i + 1}
      </motion.button>
    </div>
  );
}

/** A pinned scene. Scroll turns an orbit; each step opens its own iris with the component that answers the question. */
export function AnswerScene({ steps }: { steps: Step[] }) {
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const m = matchMedia("(max-width: 1023px)");
    const f = () => setNarrow(m.matches);
    f();
    m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);

  const n = steps.length;
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const { scrollYProgress } = useScroll({ target: box, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => setIdx(Math.min(n - 1, Math.max(0, Math.floor(p * n)))));

  // ring angle follows scroll continuously, so the orbit turns as you read
  const ringTarget = useTransform(scrollYProgress, [0, 1], [0, -(360 / n) * (n - 1)]);
  const ring = useSpring(ringTarget, { stiffness: 70, damping: 20 });
  const spin = useTransform(ring, (r) => `${r}deg`);
  const rx = useSpring(useTransform(my, (v) => v * -9), { stiffness: 80, damping: 16 });
  const ry = useSpring(useTransform(mx, (v) => v * 11), { stiffness: 80, damping: 16 });
  const sx = useSpring(useTransform(mx, (v) => v * -40), { stiffness: 40, damping: 18 });
  const sy = useSpring(useTransform(my, (v) => v * -40), { stiffness: 40, damping: 18 });
  const qx = useSpring(useTransform(mx, (v) => v * 16), { stiffness: 60, damping: 18 });
  const numY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const sx2 = useTransform(sx, (v) => v * 0.4); // hooks live above the early return below, never inside the JSX
  const sy2 = useTransform(sy, (v) => v * 0.4);

  const jump = (i: number) => {
    const el = box.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + ((i + 0.5) / n) * (el.offsetHeight - window.innerHeight), behavior: reduce ? "auto" : "smooth" });
  };

  // no pinning for reduced motion or small screens, where the scene would not fit one screen
  if (reduce || narrow) {
    return (
      <div id="principles" className="mx-auto grid max-w-[1400px] gap-20 px-4 py-20 md:px-8">
        <h2 className="text-base text-mute md:text-lg">Motion should answer a question.</h2>
        {steps.map((s, i) => (
          <div key={s.slug} className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-sm tabular-nums text-mute">0{i + 1}</p>
              <h3 className="mt-3 font-display text-5xl font-semibold leading-[0.98] tracking-tighter md:text-6xl">{s.question}</h3>
              <p className="mt-5 max-w-[40ch] text-lg text-mute">{s.answer}</p>
              <Link href={`/components/${s.slug}`} className="mt-6 inline-flex items-center gap-2 font-medium text-ink underline decoration-accent decoration-2 underline-offset-8">{s.name}<ArrowRightIcon width={16} height={16} /></Link>
            </div>
            <div className="flex min-h-72 items-center justify-center overflow-hidden rounded-[40px] bg-surface p-6 lg:col-span-7">{s.demo}</div>
          </div>
        ))}
      </div>
    );
  }

  const s = steps[idx];
  return (
    <div ref={box} id="principles" style={{ height: `${n * 120}vh` }} className="relative">
      <div
        className="sticky top-0 h-[100dvh] overflow-hidden"
        onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5); }}
        onPointerLeave={() => { mx.set(0); my.set(0); }}
      >
        {/* deep space: drifting stars, two nebulae that change place with each step */}
        <motion.div aria-hidden className="pointer-events-none absolute -inset-16 text-ink opacity-[0.28]" style={{ backgroundImage: STARS, backgroundSize: "180px 200px", x: sx, y: sy }} />
        <motion.div aria-hidden className="pointer-events-none absolute -inset-16 text-ink opacity-[0.16]" style={{ backgroundImage: STARS, backgroundSize: "290px 260px", backgroundPosition: "70px 40px", x: sx2, y: sy2 }} />
        <motion.div aria-hidden className="pointer-events-none absolute size-[44rem] rounded-full bg-accent blur-3xl" animate={{ left: ["62%", "48%", "70%"][idx], top: ["-10%", "30%", "5%"][idx], opacity: 0.2 }} transition={{ type: "spring", stiffness: 30, damping: 16 }} />
        <motion.div aria-hidden className="pointer-events-none absolute size-[30rem] rounded-full bg-accent blur-3xl" animate={{ left: ["-8%", "10%", "-12%"][idx], top: ["55%", "10%", "40%"][idx], opacity: 0.1 }} transition={{ type: "spring", stiffness: 30, damping: 16 }} />

        {/* giant ghost numeral */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={idx} aria-hidden initial={{ opacity: 0, y: 80 }} animate={{ opacity: 0.06, y: 0 }} exit={{ opacity: 0, y: -80 }} transition={{ duration: 0.5, ease: EASE }} className="pointer-events-none absolute bottom-[-6vw] left-[-1vw] select-none font-display text-[34vw] font-semibold leading-none tracking-tighter text-ink">
            <motion.span style={{ y: numY }} className="block">0{idx + 1}</motion.span>
          </motion.span>
        </AnimatePresence>

        <div className="relative mx-auto grid h-full w-full max-w-[1500px] items-center gap-6 px-8 lg:grid-cols-12">
          <motion.div style={{ x: qx }} className="min-w-0 lg:col-span-6">
            <h2 className="mb-8 text-lg text-mute">Motion should answer a question.</h2>
            <div className="min-h-[18rem]"><Words key={idx} text={s.question} /></div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={idx} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }} className="mt-4 min-h-[8.5rem]">
                <p className="max-w-[42ch] text-xl text-mute">{s.answer}</p>
                <Link href={`/components/${s.slug}`} className="mt-5 inline-flex items-center gap-2 font-medium text-ink underline decoration-accent decoration-2 underline-offset-8">{s.name}<ArrowRightIcon width={16} height={16} /></Link>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* the orbit: a ring that turns with scroll, three steps riding it, the live component at its heart */}
          <div className="relative grid place-items-center lg:col-span-6" style={{ perspective: 1400, ["--ring" as string]: "clamp(28rem, 40vw, 40rem)" }}>
            <motion.div role="tablist" aria-label="Principles" className="absolute left-1/2 top-1/2 -ml-[calc(var(--ring)/2)] -mt-[calc(var(--ring)/2)] aspect-square w-[--ring]" style={{ rotate: spin, width: "var(--ring)" }}>
              <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 size-full text-ink opacity-25"><circle cx="50" cy="50" r="49.5" fill="none" stroke="currentColor" strokeWidth="0.12" strokeDasharray="0.6 1.2" /></svg>
              {steps.map((st, i) => <Node key={st.slug} i={i} n={n} ring={ring} on={i === idx} label={st.name} onPick={() => jump(i)} />)}
            </motion.div>
            <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} className="relative z-10 w-[min(26rem,34vw)] min-w-[22rem]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={idx}
                  initial={{ clipPath: "inset(49% 49% 49% 49% round 48px)", opacity: 0.4 }}
                  animate={{ clipPath: "inset(0% 0% 0% 0% round 48px)", opacity: 1 }}
                  exit={{ clipPath: "inset(49% 49% 49% 49% round 48px)", opacity: 0.4 }}
                  transition={{ duration: 0.7, ease: EASE }}
                  className="grid min-h-[27rem] place-items-center rounded-[48px] bg-surface p-6"
                >
                  <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.25, duration: 0.5, ease: EASE }} className="flex w-full items-center justify-center">{s.demo}</motion.div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
        <motion.div aria-hidden className="absolute inset-x-0 bottom-0 h-1 origin-left bg-accent/50" style={{ scaleX: scrollYProgress }} />
      </div>
    </div>
  );
}
