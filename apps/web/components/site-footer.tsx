import Link from "next/link";
import type { ReactNode } from "react";
import { BugAntIcon, GlobeAltIcon } from "@heroicons/react/24/outline";
import { siGithub, siLinkedin, siNpm, siX, type SimpleIcon } from "simple-icons";
import { SiteThemeSwitch } from "./theme-switch";
import { Logo } from "./logo";
import { DOCS } from "../lib/nav";
import { GITHUB_URL, NPM_URL, SOCIALS } from "../lib/site";

/** A Simple Icons brand mark in the current text colour. Pinned to simple-icons 13 because later releases dropped the LinkedIn mark. */
const Brand = ({ icon, size = 16 }: { icon: SimpleIcon; size?: number }) => (
  <svg aria-hidden role="img" viewBox="0 0 24 24" width={size} height={size} fill="currentColor"><path d={icon.path} /></svg>
);
const glyph = { width: 17, height: 17, strokeWidth: 1.6 } as const;

const link = "inline-flex items-center gap-2.5 rounded-md py-1 text-sm text-mute transition-colors hover:text-ink";

function Item({ href, icon, children, external, me }: { href: string; icon?: ReactNode; children: string; external?: boolean; me?: boolean }) {
  const inner = <>{icon && <span aria-hidden className="grid size-5 shrink-0 place-items-center">{icon}</span>}{children}</>;
  return (
    <li>
      {external ? <a href={href} target="_blank" rel={me ? "me noopener noreferrer" : "noopener noreferrer"} className={link}>{inner}</a> : <Link href={href} className={link}>{inner}</Link>}
    </li>
  );
}

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <nav aria-label={title}>
      <h2 className="text-sm font-semibold tracking-normal">{title}</h2>
      <ul className="mt-3 space-y-1">{children}</ul>
    </nav>
  );
}

const social = (name: string) => SOCIALS.find((s) => s.name === name)!.href;

/** Site footer: brand on the left, three link columns on the right. Follows the page theme. */
export function SiteFooter() {
  return (
    <footer data-shell className="mt-24 border-t border-line">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-4 py-14 md:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="max-w-sm">
          <Link href="/" aria-label="smoui home" className="inline-flex rounded-lg text-lg"><Logo size={26} /></Link>
          <p className="mt-4 text-sm leading-relaxed text-mute">Animated React components built on motion. Typed, themeable, and free under the MIT license.</p>
          <a href="https://www.producthunt.com/products/smoui?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-smoui" target="_blank" rel="noopener noreferrer" className="mt-6 inline-block">
            {/* eslint-disable-next-line @next/next/no-img-element -- remote SVG badge from Product Hunt */}
            <img loading="lazy" alt="smoui on Product Hunt" width={200} height={43} src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1319025&theme=light&t=1794843785016" />
          </a>
          <div className="mt-6 w-fit min-[360px]:hidden"><SiteThemeSwitch /></div>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
          <Column title="Docs">
            {DOCS.map((d) => <Item key={d.href} href={d.href}>{d.name}</Item>)}
            <Item href="/components">Components</Item>
          </Column>
          <Column title="Project">
            <Item external href={NPM_URL} icon={<Brand icon={siNpm} />}>npm</Item>
            <Item external href={GITHUB_URL} icon={<Brand icon={siGithub} />}>Repository</Item>
            <Item external href={`${GITHUB_URL}/issues`} icon={<BugAntIcon {...glyph} />}>Issues</Item>
          </Column>
          <Column title="Author">
            <Item external me href={social("Portfolio")} icon={<GlobeAltIcon {...glyph} />}>Portfolio</Item>
            <Item external me href={social("GitHub")} icon={<Brand icon={siGithub} />}>GitHub</Item>
            <Item external me href={social("LinkedIn")} icon={<Brand icon={siLinkedin} />}>LinkedIn</Item>
            <Item external me href={social("X")} icon={<Brand icon={siX} size={15} />}>X</Item>
          </Column>
        </div>
      </div>
      <p className="mx-auto max-w-[1400px] px-4 pb-10 text-sm text-mute md:px-8">&copy; {new Date().getFullYear()} Ashutosh Swamy</p>
    </footer>
  );
}
