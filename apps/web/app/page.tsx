import Link from "next/link";
import type { ReactNode } from "react";
import { StartScene } from "../components/start-scene";
import { IndexScene } from "../components/index-scene";
import { AnswerScene } from "../components/answer-scene";
import { HeroScene } from "../components/hero-scene";
import { SiteThemeSwitch } from "../components/theme-switch";
import { Logo } from "../components/logo";
import { SiteFooter } from "../components/site-footer";
import { registry } from "../lib/registry";

export const metadata = {
  title: { absolute: "smoui: smooth motion, obvious UI" },
  description: "Art-directed React components built on motion. Live previews, install commands, usage code and props for every component. Copy one into your project in minutes.",
  alternates: { canonical: "/" },
};

const ORDER = ["Buttons", "Inputs", "Navigation", "Cards", "Pricing", "Charts", "Overlays", "Layout", "Data", "Auth", "Finance", "Media", "Text", "AI", "Effects"];
const by = (slug: string) => registry.find((e) => e.slug === slug)!;
const tile = "relative flex items-center justify-center overflow-hidden rounded-[28px] bg-surface p-6";
const cta = "inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-on-accent transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 motion-reduce:transition-none";
const SAMPLE: Record<string, string> = { Buttons: "magnetic-button", Inputs: "jelly-slider", Navigation: "dock", Cards: "tilt-card", Pricing: "order-summary", Charts: "donut-chart", Overlays: "dialog", Layout: "bento-grid", Data: "stat-card", Auth: "passkey-button", Finance: "balance-chart", Text: "scramble-text", AI: "ai-orb", Effects: "aurora" };
const PRINCIPLES = [
  { slug: "dialog", question: "Where did that come from?", answer: "A dialog grows out of the button that opened it and folds back into it, so you never lose your place." },
  { slug: "order-summary", question: "What just changed?", answer: "Enter a promo code and the discount slides in while the total rolls down. The change is the animation." },
  { slug: "hold-button", question: "What happens if I let go?", answer: "A destructive action fills while you hold it. Let go early and it drains back. Nothing fires by surprise." },
];
const h2 = "text-4xl font-semibold tracking-tighter md:text-6xl";

function Block({ id, children }: { id?: string; children: ReactNode }) {
  return <section id={id} className="mx-auto max-w-[1400px] scroll-mt-4 px-4 py-20 md:px-8 md:py-28">{children}</section>;
}

export default function Landing() {
  const total = registry.length;
  const ways = ORDER.map((name) => {
    const inCat = registry.filter((e) => e.category === name);
    const pick = inCat.find((e) => e.slug === SAMPLE[name]) ?? inCat[0];
    return inCat.length ? { name, count: inCat.length, sample: pick.name, demo: pick.demo, items: [pick, ...inCat.filter((e) => e !== pick)].map((e) => ({ name: e.name, slug: e.slug })) } : null;
  }).filter((x): x is NonNullable<typeof x> => x !== null);

  return (
    <>
      <header className="absolute inset-x-0 top-0 z-40 mx-auto flex h-16 max-w-[1400px] items-center justify-between px-4 md:px-8">
        <Link href="/" className="text-xl" aria-label="smoui home"><Logo size={28} /></Link>
        <nav aria-label="Primary" className="flex items-center gap-1 text-sm">
          <a href="#start" className="hidden rounded-full px-4 py-2 text-mute transition-colors hover:text-ink sm:block">Get started</a>
          <Link href="/components" className="rounded-full bg-ink px-4 py-2 font-medium text-bg"><span className="max-[419px]:hidden">Browse components</span><span className="min-[420px]:hidden">Browse</span></Link>
          <SiteThemeSwitch />
        </nav>
      </header>

      <main>
        <HeroScene />

        {/* Pinned scene: three questions, each answered by a real component */}
        <AnswerScene steps={PRINCIPLES.map((p) => ({ ...p, name: by(p.slug).name, demo: by(p.slug).demo }))} />

        {/* Index: every category as huge type, a live component for each */}
        <Block id="index">
          <IndexScene total={total} ways={ways} />
        </Block>

        {/* Get started: the install types itself, then the real component appears */}
        <Block id="start">
          <StartScene />
        </Block>
      </main>

      <SiteFooter />
    </>
  );
}
