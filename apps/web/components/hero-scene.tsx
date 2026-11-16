"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { ArrowRightIcon, BellIcon, CubeIcon, EnvelopeIcon, HomeIcon, MusicalNoteIcon, SwatchIcon } from "@heroicons/react/24/outline";
import { AddButton, AvatarGroup, CopyCommand, CreditCard, Dock, MiniPlayer, NotchDial, PasskeyButton, ProximityText, StarRating, Stepper } from "@ashutoshswamy/smoui";

const iw = { width: 22, height: 22, strokeWidth: 1.6 };
const SPRING = { stiffness: 90, damping: 18, mass: 0.6 };
const PEOPLE = [{ name: "Iris Vale", status: "online" as const }, { name: "Teo Marsh", status: "busy" as const }, { name: "Noor Haddad" }, { name: "Cal Rivers", status: "away" as const }, { name: "Ada Quill" }, { name: "Jun Park" }];
const TRACKS = [{ title: "Low Tide", artist: "Pale Harbor", duration: 192 }, { title: "Static Bloom", artist: "Juniper Wire", duration: 167 }];
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

interface ObjProps {
  mx: MotionValue<number>;
  my: MotionValue<number>;
  scroll: MotionValue<number>;
  /** 0.4 far and soft, 1.3 near and sharp. Sets parallax, scale, blur and bob speed. */
  depth: number;
  pos: string;
  /** Smallest screen it shows on. Items near the headline wait for a wider screen, where there is room beside it. */
  from?: "lg" | "xl" | "2xl";
  children: ReactNode;
}

/** One live component floating in the scene. Nearer ones move more with the pointer and with scroll, farther ones blur and go quiet. */
function Obj({ mx, my, scroll, depth, pos, from = "lg", children }: ObjProps) {
  const reduce = useReducedMotion();
  const far = depth < 0.7;
  const x = useSpring(useTransform(mx, (v) => v * depth * -90), SPRING);
  const py = useSpring(useTransform(my, (v) => v * depth * -90), SPRING);
  const sy = useTransform(scroll, [0, 1], [0, depth * -220]);
  const y = useTransform([py, sy], ([a, b]: number[]) => a + b);
  return (
    <div className={`absolute hidden ${from === "2xl" ? "2xl:block" : from === "xl" ? "xl:block" : "lg:block"} ${pos}`} style={{ zIndex: Math.round(depth * 10), pointerEvents: far ? "none" : "auto" }}>
      <motion.div style={{ x: reduce ? 0 : x, y: reduce ? sy : y }}>
        <motion.div
          animate={reduce ? undefined : { y: [0, -12 * depth, 0] }}
          transition={{ duration: 4 + depth * 2, repeat: Infinity, ease: "easeInOut" }}
          style={{ scale: 0.7 + depth * 0.3, filter: far ? "blur(2.5px)" : undefined, opacity: far ? 0.55 : 1 }}
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}

export function HeroScene() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const blobX = useSpring(useTransform(mx, (v) => v * 140), SPRING);
  const blobY = useSpring(useTransform(my, (v) => v * 140), SPRING);

  const move = (e: React.PointerEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width, ny = (e.clientY - r.top) / r.height;
    if (!reduce) { mx.set(nx - 0.5); my.set(ny - 0.5); }
  };
  const leave = () => { mx.set(0); my.set(0); };
  const o = { mx, my, scroll: scrollYProgress };

  return (
    <section ref={ref} onPointerMove={move} onPointerLeave={leave} className="relative isolate flex min-h-[100dvh] flex-col items-center justify-center overflow-x-clip overflow-y-clip px-4 pb-36 pt-24 md:px-8">
      {/* atmosphere: two soft accent blobs */}
      <motion.div aria-hidden className="pointer-events-none absolute -left-40 top-10 -z-10 size-[32rem] rounded-full bg-accent opacity-[0.16] blur-3xl" style={{ x: reduce ? 0 : blobX, y: reduce ? 0 : blobY }} />
      <motion.div aria-hidden className="pointer-events-none absolute -right-40 bottom-0 -z-10 size-[28rem] rounded-full bg-accent opacity-[0.1] blur-3xl" style={{ x: reduce ? 0 : blobX, y: reduce ? 0 : blobY, scale: 1.2 }} />

      {/* the scene: real components at different depths */}
      <Obj {...o} depth={1.1} pos="left-[3%] top-[11%]"><AvatarGroup size={46} max={4} ringColor="var(--bg)" people={PEOPLE} /></Obj>
      <Obj {...o} depth={0.45} from="2xl" pos="left-[2%] top-[44%]"><div className="w-64"><NotchDial showRing={false} defaultValue={6} label="Exposure" /></div></Obj>
      <Obj {...o} depth={1.3} pos="bottom-[20%] left-[5%]"><AddButton name="Croissant" defaultQuantity={1} max={6} /></Obj>
      <Obj {...o} depth={0.5} from="2xl" pos="left-[7%] top-[66%]"><div className="w-72"><Stepper steps={["Account", "Plan", "Pay"]} defaultCurrent={1} /></div></Obj>
      <Obj {...o} depth={1.2} pos="right-[3%] top-[11%]"><div className="w-80"><MiniPlayer tracks={TRACKS} autoPlay /></div></Obj>
      <Obj {...o} depth={0.55} pos="right-[33%] top-[5%]"><PasskeyButton onAuthenticate={() => wait(1400)} /></Obj>
      <Obj {...o} depth={0.9} from="xl" pos="bottom-[17%] right-[6%]"><div className="w-60"><CreditCard number="4242 4242 4242 8431" name="Ada Lovelace" expiry="09/29" cvc="418" /></div></Obj>
      <Obj {...o} depth={1.0} pos="bottom-[5%] left-1/2 -translate-x-1/2">
        <Dock items={[{ label: "Home", icon: <HomeIcon {...iw} /> }, { label: "Palette", icon: <SwatchIcon {...iw} /> }, { label: "Music", icon: <MusicalNoteIcon {...iw} /> }, { label: "Objects", icon: <CubeIcon {...iw} /> }, { label: "Alerts", icon: <BellIcon {...iw} /> }, { label: "Mail", icon: <EnvelopeIcon {...iw} /> }]} />
      </Obj>

      <motion.div style={{ y: reduce ? 0 : textY, opacity: reduce ? 1 : textOpacity }} className="relative z-30 mx-auto grid max-w-5xl justify-items-center text-center">
        <h1 className="rise break-words font-display text-6xl font-semibold leading-[0.95] tracking-tighter sm:text-7xl md:text-8xl lg:text-[7.25rem]" style={{ "--i": 0 } as React.CSSProperties}>
          <span className="block"><ProximityText text="Smooth motion," radius={180} scale={1.14} restOpacity={1} padding="0" /></span>
          <span className="block text-accent"><ProximityText text="obvious UI." radius={180} scale={1.14} restOpacity={1} padding="0" /></span>
        </h1>
        <p className="rise mt-8 max-w-[38ch] text-lg text-mute md:text-xl" style={{ "--i": 1 } as React.CSSProperties}>React components where every movement tells you what just happened.</p>
        <div className="rise mt-10 flex flex-wrap items-center justify-center gap-3" style={{ "--i": 2 } as React.CSSProperties}>
          <Link href="/components" className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-medium text-on-accent transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 motion-reduce:transition-none">Browse components<ArrowRightIcon width={18} height={18} /></Link>
          <div className="w-[300px] max-w-full" style={{ "--smoui-surface": "var(--surface)" } as React.CSSProperties}><CopyCommand command="npm i @ashutoshswamy/smoui" /></div>
        </div>
      </motion.div>

      {/* small screens: no room to float, so a few live ones sit under the buttons */}
      <div className="relative z-30 mt-12 flex flex-wrap items-center justify-center gap-5 lg:hidden">
        <AvatarGroup size={40} max={4} ringColor="var(--bg)" people={PEOPLE} />
        <AddButton name="Croissant" defaultQuantity={1} max={6} />
        <StarRating defaultValue={4} />
      </div>
    </section>
  );
}
