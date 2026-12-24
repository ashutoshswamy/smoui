import Link from "next/link";
import { VinylPlayer } from "@ashutoshswamy/smoui";
import { STYLE_NAMES } from "@ashutoshswamy/smoui/styles";
import { MoneyScreen } from "../components/finance-demos";
import { Gestures, type Gesture } from "../components/gestures";
import { InstallTabs } from "../components/install-tabs";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { StyleLane } from "../components/style-demos";
import { StylePicker } from "../components/style-picker";
import { NAV } from "../lib/nav";
import { registry } from "../lib/registry";
import { HOME_TITLE, pageMeta } from "../lib/site";

export const metadata = {
  ...pageMeta("/", HOME_TITLE, "Animated React components you can own. Add one with the shadcn CLI or install the npm package. Live previews, usage code and props for every component."),
  title: { absolute: HOME_TITLE },
};

const h2 = "text-3xl font-semibold tracking-tight md:text-5xl";
const lede = "mt-4 max-w-[52ch] text-lg text-mute";
const wrap = "mx-auto max-w-[1400px] px-4 md:px-8";
const step = (i: number) => ({ "--i": i }) as React.CSSProperties;

const gesture = (verb: string, slug: string, answer: string): Gesture => {
  const c = registry.find((e) => e.slug === slug)!;
  return { verb, answer, name: c.name, href: `/components/${slug}`, demo: c.demo };
};
const GESTURES: Gesture[] = [
  gesture("Press", "product-card", "The button waits with you, then confirms when the item is really in the cart."),
  { ...gesture("Turn", "vinyl-player", "Spin the record and the song follows. Flick it hard to cross more of the track."), demo: <VinylPlayer title="Low Tide" artist="Pale Harbor" duration={192} autoPlay /> },
  gesture("Flick", "swipe-deck", "Let go early and the card comes back. Go far enough and it leaves, with an undo waiting."),
  gesture("Drag", "color-picker", "The thumb leans into the move and settles where you drop it."),
  gesture("Point", "area-chart", "The guide and the figure follow your pointer from month to month."),
  gesture("Approve", "approval-gate", "An agent asks before it acts. Read the input, edit it, then allow or deny it."),
];

export default function Landing() {
  return (
    <>
      <SiteHeader />
      <main data-shell>
        <section className={`${wrap} pt-14 text-center md:pt-20`}>
          <h1 className="rise text-[clamp(2.75rem,6.2vw,5.5rem)] font-semibold leading-[1] tracking-tighter">Smooth motion, obvious UI.</h1>
          <p className="rise mx-auto mt-6 max-w-[46ch] text-lg text-mute" style={step(1)}>Animated React components you can own. The screen below is built from them, and all of it works.</p>
          <div className="rise mt-8 flex flex-wrap justify-center gap-2" style={step(2)}>
            <Link href="/components" className="rounded-lg bg-accent px-5 py-3 font-medium text-on-accent transition-opacity hover:opacity-90">Browse components</Link>
            <Link href="/docs/installation" className="rounded-lg bg-surface px-5 py-3 font-medium transition-colors hover:bg-line">Installation</Link>
          </div>
          <div className="rise mt-12 md:mt-16" style={step(3)}><MoneyScreen /></div>
        </section>

        <section className={`${wrap} pt-24 md:pt-32`}>
          <h2 className={h2}>Every gesture gets an answer</h2>
          <p className={`${lede} mb-10`}>Movement shows what your hand just did. Open one and try it.</p>
          <Gestures items={GESTURES} />
        </section>

        <section className="mt-24 bg-surface py-20 md:mt-32 md:py-28">
          <div className={wrap}>
            <h2 className={h2}>One set, five styles</h2>
            <p className={lede}>Each style sets the corners, edges and depth of every component at once. <Link href="/docs/styles" className="font-medium text-ink underline">How styles work</Link></p>
            {/* Five lanes side by side; narrow screens swipe through them. The padding keeps focus rings and shadows from being cut. */}
            <div role="region" aria-label="The five styles" tabIndex={0} className="-mx-4 mt-12 grid snap-x scroll-px-4 auto-cols-[minmax(232px,1fr)] grid-flow-col gap-8 overflow-x-auto px-4 pb-4 pt-1">
              {STYLE_NAMES.map((name) => <div key={name} className="min-w-0 snap-start"><StyleLane name={name} /></div>)}
            </div>
            <div className="mt-10 grid gap-3"><p className="text-mute">Use one for the rest of this site:</p><StylePicker /></div>
          </div>
        </section>

        <section className={`${wrap} grid gap-x-16 gap-y-8 pt-24 md:pt-32 lg:grid-cols-2`}>
          <div>
            <h2 className={h2}>Own it, or import it</h2>
            <p className={lede}>Copy the source into your project with the shadcn CLI and edit it freely, or install one typed package and get updates.</p>
          </div>
          <div className="min-w-0"><InstallTabs slug="button" file="button" name="Button" /></div>
        </section>

        <section className={`${wrap} pt-24 md:pt-32`}>
          <h2 className={h2}>{registry.length} components, {NAV.length} categories</h2>
          <ul className="mt-10 grid grid-cols-2 gap-x-8 gap-y-3 text-lg md:grid-cols-3 lg:grid-cols-4">
            {NAV.map((g) => (
              <li key={g.name}>
                <Link href={`/components?c=${encodeURIComponent(g.name)}`} className="group inline-flex items-baseline gap-2 rounded-lg font-medium">
                  <span className="group-hover:underline">{g.name}</span>
                  <span className="text-sm font-normal tabular-nums text-mute">{g.items.length}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
