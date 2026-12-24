import Link from "next/link";
import { siGithub } from "simple-icons";
import { DOCS, NAV } from "../lib/nav";
import { GITHUB_URL } from "../lib/site";
import { Logo } from "./logo";
import { SiteSearch } from "./site-search";
import { SiteThemeSwitch } from "./theme-switch";

const link = "rounded-lg px-2.5 py-1.5 text-mute transition-colors hover:text-ink aria-[current]:text-ink sm:px-3";

/** The one header on every page. */
export function SiteHeader({ current }: { current?: "docs" | "components" }) {
  return (
    <header data-shell className="sticky top-0 z-40 border-b border-line bg-bg">
      <div className="mx-auto flex h-14 max-w-[1400px] items-center gap-2 px-4 md:gap-4 md:px-8">
        <Link href="/" aria-label="smoui home" className="rounded-lg text-lg"><Logo size={24} className="max-sm:[&>span]:hidden" /></Link>
        <nav aria-label="Primary" className="flex items-center text-sm font-medium">
          <Link href="/docs" aria-current={current === "docs" ? "true" : undefined} className={link}>Docs</Link>
          <Link href="/components" aria-current={current === "components" ? "true" : undefined} className={link}>Components</Link>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <SiteSearch groups={NAV} docs={DOCS} />
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="smoui on GitHub" className="grid size-9 place-items-center rounded-lg text-mute transition-colors hover:text-ink max-sm:hidden">
            <svg aria-hidden viewBox="0 0 24 24" width={18} height={18} fill="currentColor"><path d={siGithub.path} /></svg>
          </a>
          {/* Under 360px the row has no room for this; the footer shows it there. */}
          <div className="max-[359px]:hidden"><SiteThemeSwitch /></div>
        </div>
      </div>
    </header>
  );
}
