import Link from "next/link";
import type { ReactNode } from "react";
import { BugAntIcon, GlobeAltIcon } from "@heroicons/react/24/outline";
import { siGithub, siLinkedin, siNpm, siX, type SimpleIcon } from "simple-icons";
import { Logo } from "./logo";
import { GITHUB_URL, NPM_URL, SOCIALS } from "../lib/site";

/** A Simple Icons brand mark in the current text colour. Pinned to simple-icons 13 because later releases dropped the LinkedIn mark. */
const Brand = ({ icon, size = 20 }: { icon: SimpleIcon; size?: number }) => (
  <svg aria-hidden role="img" viewBox="0 0 24 24" width={size} height={size} fill="currentColor"><path d={icon.path} /></svg>
);
const glyph = { width: 20, height: 20, strokeWidth: 1.6 } as const;

const link = "group inline-flex items-center gap-3 rounded-md py-1.5 text-base text-mute transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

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
      <h2 className="text-lg font-semibold">{title}</h2>
      <ul className="mt-5 space-y-2">{children}</ul>
    </nav>
  );
}

const social = (name: string) => SOCIALS.find((s) => s.name === name)!.href;

/** Site footer, always on the dark theme: brand and pitch on the left, three link columns on the right (two across on phones, three from tablets up). */
export function SiteFooter() {
  return (
    <footer data-theme="dark" className="mt-20 bg-bg text-ink">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-4 py-16 md:px-8 md:py-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="max-w-xl">
          <Link href="/" aria-label="smoui home" className="inline-flex items-center rounded-full bg-ink py-2.5 pl-3 pr-6 text-2xl text-bg"><Logo size={36} /></Link>
          <p className="mt-10 font-display text-3xl font-semibold leading-tight tracking-tight md:text-4xl">Smooth motion, obvious UI.</p>
          <p className="mt-5 text-lg leading-relaxed text-mute">Art-directed React components built on motion. Typed, themeable, reduced-motion aware, and free under the MIT license.</p>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3">
          <Column title="Docs">
            <Item href="/components">All components</Item>
            <Item href="/#start">Get started</Item>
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
            <Item external me href={social("X")} icon={<Brand icon={siX} size={18} />}>X</Item>
          </Column>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1400px] flex-col gap-2 px-4 pb-10 text-sm text-mute sm:flex-row sm:items-center sm:justify-between md:px-8">
        <p>&copy; {new Date().getFullYear()} Ashutosh Swamy. MIT licensed.</p>
        <a href="https://www.producthunt.com/products/smoui?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-smoui" target="_blank" rel="noopener noreferrer">
          {/* eslint-disable-next-line @next/next/no-img-element -- remote SVG badge from Product Hunt */}
          <img alt="smoui - Art-directed React components built on motion | Product Hunt" width={250} height={54} src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1319025&theme=light&t=1794843785016" />
        </a>
      </div>
    </footer>
  );
}
